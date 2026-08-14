"use client";

import onboardingOne from "../ui/stitch_campusride_mobility_app/cr-onboarding-1.svg";
import onboardingTwo from "../ui/stitch_campusride_mobility_app/cr-onboarding-2.svg";
import onboardingThree from "../ui/stitch_campusride_mobility_app/cr-onboarding-3.svg";
import { mockCampusLocations, mockNearbyVehicles, mockRides, mockVehicleSession } from "../lib/mock/data";
import { getStoredSession, markOnboardingComplete, signInWithPhone, updateStoredRiderPhone } from "../lib/services/authService";
import { acceptRide, calculateCampusFare, cancelRide, completeRide, createRideRequest, endRide, startRide, updateRide } from "../lib/services/rideService";
import { completeVehicleHandover, markVehicleSessionOverdue, recordOperatorCheckIn, requestVehicleHandover } from "../lib/services/vehicleService";
import type { Role, Ride, RideStatus, VehicleSession } from "../lib/types";
import maplibregl, { type GeoJSONSource, type Map as MapLibreMap, type Marker } from "maplibre-gl";
import PhoneInput from "react-phone-input-2";
import { useEffect, useMemo, useRef, useState } from "react";

type RiderScreen = "home" | "location" | "pickup" | "options" | "finding" | "assigned" | "trip" | "payment" | "receipt";
type OperatorScreen = "dashboard" | "tracking" | "handover" | "earnings";
type AdminScreen = "dashboard" | "rides" | "payments" | "operators" | "fleet" | "audit";

type OnboardingSlide = {
  title: string;
  body: string;
  tone: "ride" | "pay" | "custody" | "ready";
  image?: string;
};

const locations = mockCampusLocations.map((location) => location.name);
const campusPoints = Object.fromEntries(mockCampusLocations.map((location) => [location.name, { lng: location.lng, lat: location.lat }]));
const nearbyVehicles = mockNearbyVehicles;

const onboardingSlides: OnboardingSlide[] = [
  {
    title: "Campus rides",
    body: "Move across campus without the long walk.",
    tone: "ride",
    image: onboardingOne.src
  },
  {
    title: "Verified operators",
    body: "Request a verified student operator in a few taps.",
    tone: "pay",
    image: onboardingTwo.src
  },
  {
    title: "Secure payments",
    body: "Pay securely and keep every ride recorded.",
    tone: "custody",
    image: onboardingThree.src
  },
  {
    title: "Ready to ride?",
    body: "Get started with CampusRide.",
    tone: "ready"
  }
];

const statusSteps: RideStatus[] = ["requested", "accepted", "arrived", "in_progress", "payment_due", "completed"];

const money = (value: number) => `GHS ${value.toFixed(2)}`;
const titleCase = (value: string) => value.replace("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
const demoPhaseSeconds = 15;

function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    mail: <><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" /></>,
    lock: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><path d="M12 14v2" /></>,
    eye: <><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    car: <><path d="M5 16h14l-2-6H7l-2 6Z" /><path d="M7 16v3M17 16v3" /><circle cx="8" cy="19" r="1" /><circle cx="16" cy="19" r="1" /></>,
    edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></>,
    shield: <><path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" /><path d="M9 12l2 2 4-5" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bell: <><path d="M6 17h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v4.5L6 17Z" /><path d="M10 20h4" /></>,
    search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
    home: <><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    wallet: <><path d="M4 7h15a2 2 0 0 1 2 2v9H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h13" /><path d="M16 13h5" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    location: <><path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
    target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>,
    message: <><path d="M4 5h16v11H8l-4 4V5Z" /><path d="M8 9h8M8 13h5" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.6 6.8-4.2M8.6 13.4l6.8 4.2" /></>,
    alert: <><path d="M12 9v4" /><path d="M12 17h.01" /><path d="M10.3 4.1 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 4.1a2 2 0 0 0-3.4 0Z" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    back: <><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>,
    call: <path d="M7 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4c0 1-1 2-2 2A17 17 0 0 1 5 6c0-1 1-2 2-2Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>
  };

  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        {paths[name] ?? <circle cx="12" cy="12" r="8" />}
      </g>
    </svg>
  );
}

function nextStatus(status: RideStatus): RideStatus {
  if (status === "cancelled" || status === "completed") return status;
  return statusSteps[Math.min(statusSteps.indexOf(status) + 1, statusSteps.length - 1)];
}

function useTimedProgress(durationSeconds: number, onComplete?: () => void) {
  const [elapsed, setElapsed] = useState(0);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    setElapsed(0);
    completedRef.current = false;
    const startedAt = Date.now();
    const interval = window.setInterval(() => {
      const nextElapsed = Math.min(durationSeconds, Math.floor((Date.now() - startedAt) / 1000));
      setElapsed(nextElapsed);
      if (nextElapsed >= durationSeconds && !completedRef.current) {
        completedRef.current = true;
        window.clearInterval(interval);
        onCompleteRef.current?.();
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [durationSeconds]);

  return {
    elapsed,
    remaining: Math.max(durationSeconds - elapsed, 0),
    percent: Math.min(100, Math.max(0, (elapsed / durationSeconds) * 100))
  };
}

export default function Home() {
  const [splashDone, setSplashDone] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [riderName, setRiderName] = useState("Nana");
  const [riderPhone, setRiderPhone] = useState("");
  const [role, setRole] = useState<Role>("rider");
  const [riderScreen, setRiderScreen] = useState<RiderScreen>("home");
  const [operatorScreen, setOperatorScreen] = useState<OperatorScreen>("dashboard");
  const [adminScreen, setAdminScreen] = useState<AdminScreen>("dashboard");
  const [pickup, setPickup] = useState("Jean Nelson Hall");
  const [dropoff, setDropoff] = useState("Balme Library");
  const [available, setAvailable] = useState(true);
  const [rides, setRides] = useState<Ride[]>(mockRides);
  const [activeRideId, setActiveRideId] = useState<string | null>(null);
  const [vehicleSession, setVehicleSession] = useState<VehicleSession>(mockVehicleSession);

  const activeRide = rides.find((ride) => ride.id === activeRideId) ?? rides.find((ride) => ride.status !== "completed" && ride.status !== "cancelled") ?? rides[0];
  const selectedFare = calculateCampusFare(pickup, dropoff, locations);
  const revenue = rides.filter((ride) => ride.paymentStatus === "paid").reduce((sum, ride) => sum + ride.fare, 0);
  const commission = revenue * 0.3;

  const metrics = useMemo(
    () => [
      ["Live rides", rides.filter((ride) => ["accepted", "arrived", "in_progress"].includes(ride.status)).length.toString()],
      ["Completed", rides.filter((ride) => ride.status === "completed").length.toString()],
      ["Revenue", money(revenue)],
      ["Commission", money(commission)]
    ],
    [commission, revenue, rides]
  );

  useEffect(() => {
    const session = getStoredSession();

    if (session.riderName) setRiderName(session.riderName);
    if (session.riderPhone) setRiderPhone(session.riderPhone);
    if (session.onboarded) setOnboarded(true);
    if (session.role === "rider") {
      setRole("rider");
      setSignedIn(true);
    }

    const timer = window.setTimeout(() => setSplashDone(true), session.onboarded && session.role ? 350 : 2000);
    return () => window.clearTimeout(timer);
  }, []);

  function completeOnboarding() {
    markOnboardingComplete();
    setOnboarded(true);
  }

  function demoSignIn(nextRole: Role, name = "Nana", phone = "") {
    const user = signInWithPhone(name, phone, nextRole);
    setRiderName(user.fullName);
    setRiderPhone(user.phone);
    setRole(nextRole);
    setSignedIn(true);
  }

  function createRide() {
    if (pickup === dropoff) return;
    const ride = createRideRequest({
      riderName,
      pickup,
      dropoff,
      fare: selectedFare,
      requestedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    setRides((current) => [ride, ...current]);
    setActiveRideId(ride.id);
    setRiderScreen("finding");
  }

  function updateActiveRide(changes: Partial<Ride>) {
    setRides((current) => current.map((ride) => (ride.id === activeRide.id ? updateRide(ride, changes) : ride)));
  }

  function cancelActiveRide() {
    setRides((current) => current.map((ride) => (ride.id === activeRide.id ? cancelRide(ride) : ride)));
    setRiderScreen("home");
  }

  function markOperatorArrivedForDemo() {
    setRides((current) => current.map((ride) => (ride.id === activeRide.id ? startRide(ride) : ride)));
    setRiderScreen("trip");
  }

  function endTripForDemo() {
    setRides((current) => current.map((ride) => (ride.id === activeRide.id ? endRide(ride) : ride)));
    setRiderScreen("payment");
  }

  function markRideAcceptedForDemo() {
    setRides((current) => current.map((ride) => (ride.id === activeRide.id ? acceptRide(ride) : ride)));
  }

  function updateRiderPhone(nextPhone: string) {
    setRiderPhone(nextPhone);
    updateStoredRiderPhone(nextPhone);
  }

  function advanceActiveRide() {
    updateActiveRide({ status: nextStatus(activeRide.status) });
  }

  function simulatePayment() {
    setRides((current) => current.map((ride) => (ride.id === activeRide.id ? completeRide(ride) : ride)));
  }

  function operatorCheckIn() {
    setVehicleSession(recordOperatorCheckIn);
  }

  function requestHandover(target: string) {
    setVehicleSession((current) => requestVehicleHandover(current, target));
  }

  function completeHandover(receiver: string, location: string) {
    setVehicleSession((current) => completeVehicleHandover(current, receiver, location));
  }

  function markVehicleOverdue() {
    setVehicleSession(markVehicleSessionOverdue);
  }

  if (!splashDone) {
    return <SplashScreen />;
  }

  if (!onboarded) {
    return <OnboardingScreen onComplete={completeOnboarding} />;
  }

  if (!signedIn) {
    return <LoginScreen signIn={(name, phone) => demoSignIn("rider", name, phone)} />;
  }

  return (
    <main className={role === "rider" ? "app-shell rider-shell" : "app-shell"}>
      {role !== "rider" && <header className="app-header">
        <Brand compact />
      </header>}

      {role === "rider" && (
        <div className="demo-layout">
          <PhoneFrame>
            <RiderView
              activeRide={activeRide}
              cancelRide={cancelActiveRide}
              createRide={createRide}
              dropoff={dropoff}
              endTripForDemo={endTripForDemo}
              fare={selectedFare}
              markRideAcceptedForDemo={markRideAcceptedForDemo}
              markOperatorArrivedForDemo={markOperatorArrivedForDemo}
              pickup={pickup}
              riderName={riderName}
              riderPhone={riderPhone}
              screen={riderScreen}
              setDropoff={setDropoff}
              setPickup={setPickup}
              setRiderPhone={updateRiderPhone}
              setScreen={setRiderScreen}
              simulatePayment={simulatePayment}
            />
          </PhoneFrame>
          <FlowRail
            title="Rider Flow"
            items={["home", "location", "options", "pickup", "finding", "assigned", "trip", "payment", "receipt"]}
            active={riderScreen}
            onSelect={setRiderScreen}
          />
        </div>
      )}

      {role === "operator" && (
        <div className="demo-layout">
          <PhoneFrame>
            <OperatorView
              activeRide={activeRide}
              advanceRide={advanceActiveRide}
              available={available}
              commission={commission}
              completedCount={rides.filter((ride) => ride.status === "completed").length}
              completeHandover={completeHandover}
              confirmPayment={simulatePayment}
              markVehicleOverdue={markVehicleOverdue}
              operatorCheckIn={operatorCheckIn}
              requestHandover={requestHandover}
              screen={operatorScreen}
              setAvailable={setAvailable}
              setScreen={setOperatorScreen}
              vehicleSession={vehicleSession}
            />
          </PhoneFrame>
          <FlowRail title="Operator Flow" items={["dashboard", "tracking", "handover", "earnings"]} active={operatorScreen} onSelect={setOperatorScreen} />
        </div>
      )}

      {role === "admin" && (
        <div className="demo-layout">
          <PhoneFrame>
          <AdminView
          metrics={metrics}
          rides={rides}
              screen={adminScreen}
              setScreen={setAdminScreen}
              revenue={revenue}
              commission={commission}
              vehicleSession={vehicleSession}
            />
          </PhoneFrame>
          <FlowRail
            title="Admin Flow"
            items={["dashboard", "rides", "payments", "operators", "fleet", "audit"]}
            active={adminScreen}
            onSelect={setAdminScreen}
          />
        </div>
      )}
    </main>
  );
}

function CampusPhoneInput({ id, name, onChange, value }: {
  id: string;
  name: string;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <div className="phone-input-wrap">
      <PhoneInput
        country="gh"
        countryCodeEditable={false}
        disableCountryGuess
        inputProps={{
          id,
          name,
          required: true
        }}
        onChange={onChange}
        placeholder="24 000 0000"
        value={value}
      />
    </div>
  );
}

function LoginScreen({ signIn }: { signIn: (name: string, phone: string) => void }) {
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  function updateOtpDigit(value: string, index: number) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextCode = code.padEnd(6, " ").split("");
    nextCode[index] = digit || " ";
    setCode(nextCode.join("").replace(/\s/g, ""));
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  }

  function handleOtpPaste(value: string) {
    const pasted = value.replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    setCode(pasted);
    otpRefs.current[Math.min(pasted.length, 6) - 1]?.focus();
  }

  return (
    <main className="login-page">
      <section className="login-identity">
        <PinLogo />
        <h1>CampusRide</h1>
        {/* <p>Campus rides for verified students.</p> */}
      </section>

      <section className="auth-card" aria-label="CampusRide demo login">
        <label className="auth-label" htmlFor="phone">Mobile Number</label>
        <CampusPhoneInput id="phone" name="phone" onChange={setPhone} value={phone} />

        {otpSent && !verified && (
          <>
            <label className="auth-label" htmlFor="otp">Verification Code</label>
            <div className="otp-group" id="otp">
              {Array.from({ length: 6 }).map((_, index) => (
                <input
                  aria-label={`Verification digit ${index + 1}`}
                  inputMode="numeric"
                  key={index}
                  maxLength={1}
                  onChange={(event) => updateOtpDigit(event.target.value, index)}
                  onKeyDown={(event) => {
                    if (event.key === "Backspace" && !code[index] && index > 0) {
                      otpRefs.current[index - 1]?.focus();
                    }
                  }}
                  onPaste={(event) => {
                    event.preventDefault();
                    handleOtpPaste(event.clipboardData.getData("text"));
                  }}
                  ref={(element) => {
                    otpRefs.current[index] = element;
                  }}
                  type="text"
                  value={code[index] ?? ""}
                />
              ))}
            </div>
          </>
        )}

        {verified && (
          <label className="auth-name-field" htmlFor="rider-name">
            <span className="auth-label">Full Name</span>
            <input
              autoComplete="name"
              id="rider-name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              type="text"
              value={name}
            />
          </label>
        )}

        <button
          className="sign-in"
          disabled={(!otpSent && phone.trim().length < 10) || (otpSent && !verified && code.length < 6) || (verified && name.trim().length < 2)}
          onClick={() => {
            if (!otpSent) {
              setOtpSent(true);
              return;
            }
            if (!verified) {
              setVerified(true);
              return;
            }
            signIn(name, phone);
          }}
          type="button"
        >
          {!otpSent ? "Send OTP" : verified ? "Create account" : "Verify and continue"} <Icon name="arrow" />
        </button>

        {/* <p className="auth-note">
          For verified student riders. Operator and admin access is managed by CampusRide operations.
        </p> */}
      </section>

      <footer className="login-footer">
        
        <nav><a>Terms</a><a>Privacy</a><a>Safety</a></nav>
      </footer>
    </main>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "brand compact" : "brand"}>
      <PinLogo />
      <div>
        <strong>CampusRide</strong>
        {!compact && <span>Verified campus mobility</span>}
      </div>
    </div>
  );
}

function PinLogo() {
  return (
    <svg className="pin-logo" viewBox="0 0 64 72" role="img" aria-label="CampusRide">
      <path d="M32 2C17.1 2 5 14.1 5 29c0 16.9 18.6 22.1 27 41 8.4-18.9 27-24.1 27-41C59 14.1 46.9 2 32 2Z" fill="currentColor" />
      <circle cx="32" cy="29" r="14" fill="white" />
    </svg>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <section className="phone-frame">
      <div className="phone-notch" />
      {children}
    </section>
  );
}

function SplashScreen() {
  return (
    <main className="splash-page" aria-label="CampusRide loading">
      <div className="splash-logo">
        <PinLogo />
        <strong>CampusRide</strong>
      </div>
    </main>
  );
}

function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const isFinal = index === onboardingSlides.length - 1;
  const slide = onboardingSlides[index];

  useEffect(() => {
    if (paused || isFinal) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => Math.min(current + 1, onboardingSlides.length - 1));
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [index, isFinal, paused]);

  function nextSlide() {
    setIndex((current) => Math.min(current + 1, onboardingSlides.length - 1));
  }

  return (
    <main className="onboarding-page" aria-label="CampusRide introduction">
      <section className="onboarding-screen" onClick={() => !isFinal && nextSlide()}>
        <div className={`onboarding-art ${slide.tone}`} aria-hidden="true">
          {slide.image && <img alt="" className="onboarding-illustration" src={slide.image} />}
          <div className="onboarding-progress" onClick={(event) => event.stopPropagation()}>
            <button
              aria-label="Previous slide"
              className="onboarding-back"
              disabled={index === 0}
              onClick={() => setIndex((current) => Math.max(current - 1, 0))}
              type="button"
            >
              <Icon name="back" />
            </button>
            <div className="progress-line"><span style={{ width: `${((index + 1) / onboardingSlides.length) * 100}%` }} /></div>
            {!isFinal && (
              <button className="onboarding-link" onClick={onComplete} type="button">Skip</button>
            )}
          </div>
        </div>

        <footer className="onboarding-panel" onClick={(event) => event.stopPropagation()}>
          <div className="onboarding-copy">
            <h1>{slide.title}</h1>
            {slide.body && <p>{slide.body}</p>}
          </div>

          {!isFinal && (
            <div className="onboarding-dots" aria-label="Onboarding slides">
              {onboardingSlides.map((item, itemIndex) => (
                <button
                  aria-label={`Go to slide ${itemIndex + 1}`}
                  className={index === itemIndex ? "is-active" : ""}
                  key={item.title}
                  onClick={() => setIndex(itemIndex)}
                  type="button"
                />
              ))}
            </div>
          )}

          <button className="onboarding-cta" onClick={isFinal ? onComplete : nextSlide} type="button">
            {isFinal ? "Get Started" : "Next"}
          </button>
        </footer>
      </section>
    </main>
  );
}

function FlowRail<T extends string>({ title, items, active, onSelect }: { title: string; items: T[]; active: T; onSelect: (item: T) => void }) {
  return (
    <aside className="flow-rail">
      <p className="eyebrow">{title}</p>
      {items.map((item) => (
        <button className={active === item ? "is-active" : ""} key={item} onClick={() => onSelect(item)} type="button">
          {titleCase(item)}
        </button>
      ))}
    </aside>
  );
}

function RiderView(props: {
  activeRide: Ride;
  cancelRide: () => void;
  createRide: () => void;
  dropoff: string;
  endTripForDemo: () => void;
  fare: number;
  markRideAcceptedForDemo: () => void;
  markOperatorArrivedForDemo: () => void;
  pickup: string;
  riderName: string;
  riderPhone: string;
  screen: RiderScreen;
  setDropoff: (value: string) => void;
  setPickup: (value: string) => void;
  setRiderPhone: (value: string) => void;
  setScreen: (screen: RiderScreen) => void;
  simulatePayment: () => void;
}) {
  const { activeRide, screen, setScreen } = props;
  return (
    <div className="mobile-screen">
      {screen === "home" && <RiderHome {...props} />}
      {screen === "location" && <LocationSearch {...props} />}
      {screen === "pickup" && <PickupReview {...props} />}
      {screen === "options" && <RideOptions {...props} />}
      {screen === "finding" && <FindingOperator activeRide={activeRide} cancelRide={props.cancelRide} markRideAcceptedForDemo={props.markRideAcceptedForDemo} setScreen={setScreen} />}
      {screen === "assigned" && <OperatorAssigned activeRide={activeRide} cancelRide={props.cancelRide} markOperatorArrivedForDemo={props.markOperatorArrivedForDemo} />}
      {screen === "trip" && <InTrip activeRide={activeRide} endTripForDemo={props.endTripForDemo} />}
      {screen === "payment" && <PaymentScreen activeRide={activeRide} riderPhone={props.riderPhone} setRiderPhone={props.setRiderPhone} setScreen={setScreen} simulatePayment={props.simulatePayment} />}
      {screen === "receipt" && <ReceiptScreen activeRide={activeRide} setScreen={setScreen} />}
      {(screen === "home" || screen === "trip" || screen === "receipt") && (
        <MobileNav active={screen === "home" ? "Home" : "Activity"} items={["Home", "Activity", "Wallet", "Profile"]} />
      )}
    </div>
  );
}

function RiderHome({ riderName, setDropoff, setScreen }: {
  riderName: string;
  setDropoff: (value: string) => void;
  setScreen: (screen: RiderScreen) => void;
}) {
  const recentPlaces = ["Balme Library", "Night Market"];
  const suggestedPlaces = ["Engineering Hall B", "Business School", "Night Market", "Sports Complex"];
  const firstName = riderName.split(" ")[0] || "there";

  return (
    <main className="rider-home-page">
      <header className="home-service-tabs single" aria-label="CampusRide">
        <button className="is-active" type="button"><Icon name="car" /> Campus Ride</button>
      </header>

      <section className="home-content">
        <div className="home-greeting">
          <span>Good day</span>
          <strong>{firstName}</strong>
        </div>

        <button className="home-search-pill" onClick={() => setScreen("location")} type="button">
          <Icon name="search" />
          <strong>Where to?</strong>
          <span><Icon name="clock" /> Now</span>
        </button>

        <div className="home-recents-card">
          {recentPlaces.map((place) => (
            <button
              key={place}
              onClick={() => {
                setDropoff(place);
                setScreen("options");
              }}
              type="button"
            >
              <span className="suggestion-icon"><Icon name="clock" /></span>
              <span><strong>{place}</strong><small>University of Ghana campus</small></span>
              <Icon name="chevron" />
            </button>
          ))}
        </div>

        <section className="home-suggestions">
          <div>
            <h2>For you</h2>
            <button aria-label="See more suggestions" type="button"><Icon name="arrow" /></button>
          </div>
          <div className="home-destination-row">
            {suggestedPlaces.map((place) => (
              <button
                key={place}
                onClick={() => {
                  setDropoff(place);
                  setScreen("options");
                }}
                type="button"
              >
                <span><Icon name="car" /></span>
                <strong>{place}</strong>
              </button>
            ))}
          </div>
        </section>

        <section className="home-ad-space" aria-label="Promotions reserved space" />
      </section>
    </main>
  );
}

function LocationSearch({ pickup, dropoff, setPickup, setDropoff, setScreen }: {
  pickup: string;
  dropoff: string;
  setPickup: (value: string) => void;
  setDropoff: (value: string) => void;
  setScreen: (screen: RiderScreen) => void;
}) {
  const [activeField, setActiveField] = useState<"pickup" | "dropoff">("dropoff");
  const [mapPicking, setMapPicking] = useState(false);
  const [pickupQuery, setPickupQuery] = useState(pickup);
  const [dropoffQuery, setDropoffQuery] = useState("");
  const isPickup = activeField === "pickup";
  const query = isPickup ? pickupQuery : dropoffQuery;
  const planPlaces = locations
    .filter((place) => place.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((place) => isPickup ? place !== dropoff : place !== pickup);
  const fallbackPlaces = ["Balme Library", "Night Market", "Engineering Hall B", "Business School", "Commonwealth Hall"]
    .filter((place) => isPickup ? place !== dropoff : place !== pickup);
  const visiblePlaces = planPlaces.length ? planPlaces : fallbackPlaces;

  function selectPlace(place: string) {
    if (isPickup) {
      setPickup(place);
      setPickupQuery(place);
      setActiveField("dropoff");
      return;
    }
    setDropoff(place);
    setDropoffQuery(place);
    setScreen("options");
  }

  function useMapLocation() {
    setMapPicking(false);
    if (!isPickup) setScreen("options");
  }

  return (
    <>
      <MapLayer route={false} />
      <section className={mapPicking ? "bottom-sheet plan-map-sheet" : "bottom-sheet plan-ride-sheet"}>
        <div className="grabber" />
        {mapPicking ? (
          <>
            <SheetHead title={isPickup ? "Set pickup on map" : "Set destination on map"} backLabel="Back to plan ride" onBack={() => setMapPicking(false)} />
            <p className="map-pick-copy">Move the map to position the pin, then use this location.</p>
            <div className="sheet-action-bar">
              <button className="primary-action" onClick={useMapLocation} type="button">Use this location</button>
            </div>
          </>
        ) : (
          <>
            <div className="plan-title-row">
              <button aria-label="Back home" onClick={() => setScreen("home")} type="button"><Icon name="back" /></button>
              <h1>Plan your ride</h1>
            </div>

            <div className="plan-location-box">
              <div className={activeField === "pickup" ? "plan-location-field is-active" : "plan-location-field"}>
                <span className="plan-marker pickup-marker" />
                <input
                  aria-label="Pickup location"
                  onChange={(event) => {
                    setPickupQuery(event.target.value);
                    setActiveField("pickup");
                  }}
                  onFocus={() => setActiveField("pickup")}
                  placeholder="Pickup location"
                  value={pickupQuery}
                />
              </div>
              <div className={activeField === "dropoff" ? "plan-location-field is-active" : "plan-location-field"}>
                <span className="plan-marker drop-marker" />
                <input
                  aria-label="Destination"
                  onChange={(event) => {
                    setDropoffQuery(event.target.value);
                    setActiveField("dropoff");
                  }}
                  onFocus={() => setActiveField("dropoff")}
                  placeholder="Where to?"
                  value={dropoffQuery}
                />
              </div>
            </div>

            <div className="plan-suggestions">
              {visiblePlaces.map((place, index) => (
                <button
                  key={place}
                  onClick={() => selectPlace(place)}
                  type="button"
                >
                  <span className="suggestion-icon"><Icon name="clock" /></span>
                  <span><strong>{place}</strong><small>{query.trim() ? "Campus match" : index < 2 ? "Recent campus trip" : "Frequent campus place"}</small></span>
                  <em>{index < 2 ? "2 min" : "5 min"}</em>
                </button>
              ))}
            </div>

            <div className="plan-extra-actions">
              <button onClick={() => setMapPicking(true)} type="button">
                <span className="suggestion-icon"><Icon name="target" /></span>
                <strong>Set location on map</strong>
              </button>
              <button type="button">
                <span className="suggestion-icon"><Icon name="shield" /></span>
                <strong>Saved places</strong>
              </button>
            </div>
          </>
        )}
      </section>
    </>
  );
}

function SheetHead({ title, backLabel, onBack }: { title: string; backLabel: string; onBack: () => void }) {
  return (
    <div className="sheet-head">
      <button aria-label={backLabel} onClick={onBack} type="button"><Icon name="back" /></button>
      <strong>{title}</strong>
    </div>
  );
}

function EditableRouteFields({ pickup, dropoff, setPickup, setDropoff, onSetPickupMap }: {
  pickup: string;
  dropoff: string;
  setPickup: (value: string) => void;
  setDropoff: (value: string) => void;
  onSetPickupMap?: () => void;
}) {
  const [editing, setEditing] = useState<"pickup" | "dropoff" | null>(null);
  const isPickup = editing === "pickup";
  const options = locations.filter((place) => isPickup ? place !== dropoff : place !== pickup);

  if (editing) {
    return (
      <div className="route-edit-panel">
        <div className="route-edit-title">
          <strong>{isPickup ? "Edit pickup" : "Edit destination"}</strong>
          <button aria-label="Close location editor" onClick={() => setEditing(null)} type="button">Done</button>
        </div>
        {isPickup && onSetPickupMap && (
          <button className="location-search-row" onClick={onSetPickupMap} type="button">
            <span className="location-icon"><Icon name="target" /></span>
            <span><strong>Set on map</strong><small>Adjust pickup using the map</small></span>
            <Icon name="chevron" />
          </button>
        )}
        <div className="suggestion-list compact-suggestions">
          <strong>{isPickup ? "Nearby pickup points" : "Campus places"}</strong>
          {options.map((place) => (
            <button
              key={place}
              onClick={() => {
                if (isPickup) setPickup(place);
                else setDropoff(place);
                setEditing(null);
              }}
              type="button"
            >
              <span className="suggestion-icon"><Icon name="location" /></span>
              <span><strong>{place}</strong><small>{isPickup ? "Set as pickup" : "Set as destination"}</small></span>
              <Icon name="chevron" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="editable-route-fields">
      <button className="location-search-row route-field-row" onClick={() => setEditing("pickup")} type="button">
        <span className="location-icon"><Icon name="target" /></span>
        <span><small>Pickup</small><strong>{pickup}</strong></span>
        <span className="edit-icon" aria-hidden="true"><Icon name="edit" /></span>
      </button>
      <button className="location-search-row route-field-row destination" onClick={() => setEditing("dropoff")} type="button">
        <span className="location-icon"><Icon name="search" /></span>
        <span><small>Destination</small><strong>{dropoff}</strong></span>
        <span className="edit-icon" aria-hidden="true"><Icon name="edit" /></span>
      </button>
    </div>
  );
}

function PickupReview({ pickup, dropoff, fare, setPickup, setDropoff, createRide, setScreen }: {
  pickup: string;
  dropoff: string;
  fare: number;
  setPickup: (value: string) => void;
  setDropoff: (value: string) => void;
  createRide: () => void;
  setScreen: (screen: RiderScreen) => void;
}) {
  const [mapPicking, setMapPicking] = useState(false);

  return (
    <>
      <MapLayer route focus="pickup" pickup={pickup} dropoff={dropoff} />
      <section className={mapPicking ? "bottom-sheet pickup-confirm-sheet map-pick-sheet" : "bottom-sheet pickup-confirm-sheet"}>
        <div className="grabber" />
        {mapPicking ? (
          <>
            <SheetHead title="Set on map" backLabel="Back to pickup search" onBack={() => setMapPicking(false)} />
            <p className="map-pick-copy">Move the map to adjust your pickup point, then confirm the spot below.</p>
            <div className="sheet-action-bar">
              <button className="primary-action" onClick={() => setMapPicking(false)} type="button">Use this pickup</button>
            </div>
          </>
        ) : (
          <>
            <SheetHead title="Confirm pickup" backLabel="Back to trips" onBack={() => setScreen("options")} />
            <EditableRouteFields pickup={pickup} dropoff={dropoff} setPickup={setPickup} setDropoff={setDropoff} onSetPickupMap={() => setMapPicking(true)} />
            <div className="fare-row final-fare">
              <div><strong>Campus Ride</strong><span>{pickup} to {dropoff}</span></div>
              <strong>{money(fare)}</strong>
            </div>
            <div className="sheet-action-bar">
              <button className="primary-action" onClick={createRide} type="button">Confirm trip</button>
            </div>
          </>
        )}
      </section>
    </>
  );
}

function RideOptions({ pickup, dropoff, fare, setPickup, setDropoff, setScreen }: {
  pickup: string;
  dropoff: string;
  fare: number;
  setPickup: (value: string) => void;
  setDropoff: (value: string) => void;
  setScreen: (screen: RiderScreen) => void;
}) {
  return (
    <>
      <MapLayer route vehicle pickup={pickup} dropoff={dropoff} />
      <section className="bottom-sheet tall">
        <div className="grabber" />
        <SheetHead title="Choose a trip" backLabel="Back to destination" onBack={() => setScreen("location")} />
        <EditableRouteFields pickup={pickup} dropoff={dropoff} setPickup={setPickup} setDropoff={setDropoff} />
        <button className="ride-option selected" type="button">
          <span className="ride-option-icon"><Icon name="car" /></span>
          <span><strong>Campus Ride</strong><small>4 min pickup · up to 10 min trip</small></span>
          <strong>{money(fare)}</strong>
        </button>
        <div className="payment-note"><span>MOMO</span><small>Pay securely at ride end</small></div>
        <div className="sheet-action-bar">
          <button className="primary-action" disabled={fare === 0} onClick={() => setScreen("pickup")} type="button">Choose Campus Ride</button>
        </div>
      </section>
    </>
  );
}

function FindingOperator({ activeRide, cancelRide, markRideAcceptedForDemo, setScreen }: {
  activeRide: Ride;
  cancelRide: () => void;
  markRideAcceptedForDemo: () => void;
  setScreen: (screen: RiderScreen) => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      markRideAcceptedForDemo();
      setScreen("assigned");
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [activeRide.id]);

  return (
    <>
      <MapLayer route vehicle pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
      <header className="simple-top"><Brand compact /></header>
      <section className="center-card">
        <div className="radar"><PinLogo /></div>
        <h2>Trip requested</h2>
        <p>Finding a verified operator and calculating pickup time.</p>
      </section>
      <section className="bottom-sheet compact-sheet">
        <div className="eta-card"><strong>Estimated pickup</strong><span>3-4 minutes</span></div>
        <RouteLine pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
        <button className="ride-cancel-action" aria-label="Cancel ride" onClick={cancelRide} type="button"><Icon name="x" /></button>
      </section>
    </>
  );
}

function RouteProgress({ percent, mode = "approach" }: { percent: number; mode?: "approach" | "trip" }) {
  const progress = Math.min(100, Math.max(0, percent));
  return (
    <div className={`route-progress ${mode}`} aria-hidden="true">
      <span style={{ width: `${progress}%` }} />
      <i style={{ left: `${progress}%` }}><Icon name="car" /></i>
    </div>
  );
}

function OperatorAssigned({ activeRide, cancelRide, markOperatorArrivedForDemo }: {
  activeRide: Ride;
  cancelRide: () => void;
  markOperatorArrivedForDemo: () => void;
}) {
  const progress = useTimedProgress(demoPhaseSeconds, markOperatorArrivedForDemo);

  return (
    <>
      <MapLayer route vehicle pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
      <section className="bottom-sheet tall">
        <div className="grabber" />
        <div className="ride-progress-head">
          <div><strong>{activeRide.operator} is {progress.remaining}s away</strong><span>Heading to {activeRide.pickup}</span></div>
          <span className="status active">Assigned</span>
        </div>
        <RouteProgress percent={progress.percent} />
        <OperatorCard ride={activeRide} />
        <RouteLine pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
        <p className="passive-state-copy">Your operator will mark arrival and start the trip. Keep this screen open to track them.</p>
        <div className="ride-demo-actions">
          <button className="demo-arrival-action" onClick={markOperatorArrivedForDemo} type="button">Demo: operator arrived</button>
          <button className="ride-cancel-action" aria-label="Cancel ride" onClick={cancelRide} type="button"><Icon name="x" /></button>
        </div>
      </section>
    </>
  );
}

function InTrip({ activeRide, endTripForDemo }: { activeRide: Ride; endTripForDemo: () => void }) {
  const progress = useTimedProgress(demoPhaseSeconds, endTripForDemo);

  return (
    <>
      <MapLayer route vehicle pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
      <header className="simple-top"><strong>On trip</strong><span className="status active">{progress.remaining}s left</span></header>
      <section className="bottom-sheet tall trip-sheet">
        <div className="ride-progress-head">
          <div><strong>Heading to {activeRide.dropoff}</strong><span>{progress.remaining}s left · demo trip</span></div>
          <span className="status active">On trip</span>
        </div>
        <RouteProgress percent={progress.percent} mode="trip" />
        <RouteLine pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
        <OperatorCard ride={activeRide} />
        <p className="passive-state-copy">Trip status updates from the operator and GPS. Payment opens when the ride ends.</p>
        <div className="ride-demo-actions">
          <button className="demo-arrival-action" onClick={endTripForDemo} type="button">Demo: operator ended trip</button>
        </div>
      </section>
    </>
  );
}

function PaymentScreen({ activeRide, riderPhone, setRiderPhone, setScreen, simulatePayment }: {
  activeRide: Ride;
  riderPhone: string;
  setRiderPhone: (value: string) => void;
  setScreen: (screen: RiderScreen) => void;
  simulatePayment: () => void;
}) {
  const [paymentPhone, setPaymentPhone] = useState(riderPhone);

  useEffect(() => {
    if (paymentPhone) return;
    const savedPhone = window.localStorage.getItem("campusride:riderPhone") ?? "";
    if (riderPhone || savedPhone) setPaymentPhone(riderPhone || savedPhone);
  }, [paymentPhone, riderPhone]);

  function updatePaymentPhone(nextPhone: string) {
    setPaymentPhone(nextPhone);
    setRiderPhone(nextPhone);
  }

  return (
    <>
      <MapLayer route pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
      <header className="simple-top"><Brand compact /></header>
      <section className="bottom-sheet payment-sheet">
        <div className="grabber" />
        <h2>Payment required</h2>
        <p>Pay before leaving the vehicle.</p>
        <div className="amount-card"><span>Total fare</span><strong>{money(activeRide.fare)}</strong></div>
        <label className="field-row payment-phone-field">Mobile Money Number<CampusPhoneInput id="payment-phone" name="payment-phone" onChange={updatePaymentPhone} value={paymentPhone} /></label>
        <label className="field-row">Network<select><option>MTN Mobile Money</option><option>Telecel Cash</option><option>AirtelTigo Money</option></select></label>
        <div className="payment-method-note">
          <strong>Approval prompt</strong>
          <span>Approve the payment on your phone. Keep this screen open.</span>
        </div>
        <div className="sheet-action-bar">
          <button className="primary-action" onClick={() => { simulatePayment(); setScreen("receipt"); }} type="button">Request payment</button>
        </div>
        <small>You can change the number before requesting payment.</small>
      </section>
    </>
  );
}

function ReceiptScreen({ activeRide, setScreen }: { activeRide: Ride; setScreen: (screen: RiderScreen) => void }) {
  return (
    <section className="receipt-view">
      <div className="receipt-top">
        <Brand compact />
        <button aria-label="Close receipt" onClick={() => setScreen("home")} type="button"><Icon name="x" /></button>
      </div>
      <div className="success-mark"><Icon name="check" /></div>
      <h1>Ride completed</h1>
      <p>Your CampusRide receipt is ready.</p>
      <div className="receipt-card">
        <RouteLine pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
        <dl>
          <div><dt>Operator</dt><dd>{activeRide.operator}</dd></div>
          <div><dt>Vehicle</dt><dd>{activeRide.vehicle}</dd></div>
          <div><dt>Moolre Ref</dt><dd>{activeRide.moolreRef}</dd></div>
          <div><dt>Total Paid</dt><dd>{money(activeRide.fare)}</dd></div>
        </dl>
      </div>
      <button className="primary-action" onClick={() => setScreen("home")} type="button">Back home</button>
    </section>
  );
}

function OperatorView(props: {
  activeRide: Ride;
  advanceRide: () => void;
  available: boolean;
  commission: number;
  completedCount: number;
  completeHandover: (receiver: string, location: string) => void;
  confirmPayment: () => void;
  markVehicleOverdue: () => void;
  operatorCheckIn: () => void;
  requestHandover: (target: string) => void;
  screen: OperatorScreen;
  setAvailable: (value: boolean) => void;
  setScreen: (screen: OperatorScreen) => void;
  vehicleSession: VehicleSession;
}) {
  return (
    <div className="mobile-screen operator-screen">
      {props.screen === "dashboard" && <OperatorDashboard {...props} />}
      {props.screen === "tracking" && <OperatorTracking {...props} />}
      {props.screen === "handover" && <OperatorHandover {...props} />}
      {props.screen === "earnings" && <OperatorEarnings {...props} />}
      <MobileNav active={props.screen === "earnings" ? "Earnings" : "Ride"} items={["Home", "Ride", "Earnings", "Profile"]} />
    </div>
  );
}

function OperatorDashboard({ activeRide, available, setAvailable, commission, completedCount, setScreen, vehicleSession }: {
  activeRide: Ride;
  available: boolean;
  setAvailable: (value: boolean) => void;
  commission: number;
  completedCount: number;
  setScreen: (screen: OperatorScreen) => void;
  vehicleSession: VehicleSession;
}) {
  return (
    <>
      <MapLayer mesh />
      <header className="operator-top"><Brand compact /><span className="status active">Active</span></header>
      <section className="operator-content">
        <div className="panel-card status-card">
          <div><strong>Operator Status</strong><span>Visible for campus rides</span></div>
          <button className={available ? "toggle on" : "toggle"} onClick={() => setAvailable(!available)} type="button" aria-label="Toggle availability" />
        </div>
        <div className="mini-grid">
          <Metric label="Today's Commission" value={money(commission)} />
          <Metric label="Completed Rides" value={completedCount.toString()} />
        </div>
        <VehicleCustodyCard session={vehicleSession} onOpen={() => setScreen("handover")} />
        <div className="incoming-card">
          <div className="incoming-head"><span>New Ride Request</span><span>2:45 min away</span></div>
          <RouteLine pickup={activeRide.pickup} dropoff={activeRide.dropoff} inverted />
          <div className="fare-row"><span>Fare</span><strong>{money(activeRide.fare)}</strong></div>
          <button className="primary-action" onClick={() => setScreen("tracking")} type="button">Accept Ride</button>
        </div>
      </section>
    </>
  );
}

function OperatorTracking({ activeRide, advanceRide, confirmPayment, setScreen }: { activeRide: Ride; advanceRide: () => void; confirmPayment: () => void; setScreen: (screen: OperatorScreen) => void }) {
  const needsPayment = activeRide.status === "payment_due";
  const isComplete = activeRide.status === "completed";
  return (
    <>
      <MapLayer route vehicle />
      <header className="simple-top"><button onClick={() => setScreen("dashboard")} type="button"><Icon name="back" /></button><strong>Active Pickup</strong></header>
      <section className="bottom-sheet tall">
        <div className="rider-card"><div className="avatar">NM</div><div><strong>{activeRide.rider}</strong><span>Student rider</span></div></div>
        <RouteLine pickup={activeRide.pickup} dropoff={activeRide.dropoff} />
        <div className="progress-stack">
          {statusSteps.map((step) => <span className={statusSteps.indexOf(activeRide.status) >= statusSteps.indexOf(step) ? "done" : ""} key={step}>{titleCase(step)}</span>)}
        </div>
        {needsPayment && <div className="amount-card"><span>Collect from rider before exit</span><strong>{money(activeRide.fare)}</strong></div>}
        <button
          className="primary-action"
          disabled={isComplete}
          onClick={needsPayment ? confirmPayment : advanceRide}
          type="button"
        >
          {needsPayment ? "Confirm Official Payment" : activeRide.status === "requested" ? "Mark Accepted" : `Mark ${titleCase(nextStatus(activeRide.status))}`}
        </button>
      </section>
    </>
  );
}

function OperatorHandover({
  completeHandover,
  markVehicleOverdue,
  operatorCheckIn,
  requestHandover,
  vehicleSession
}: {
  completeHandover: (receiver: string, location: string) => void;
  markVehicleOverdue: () => void;
  operatorCheckIn: () => void;
  requestHandover: (target: string) => void;
  vehicleSession: VehicleSession;
}) {
  return (
    <section className="earnings-view">
      <header className="operator-top"><h1>Vehicle Custody</h1><span className={`status ${vehicleSession.status}`}>{titleCase(vehicleSession.status)}</span></header>
      <VehicleCustodyCard session={vehicleSession} />
      <div className="panel-card">
        <strong>End Session</strong>
        <p className="muted-copy">The vehicle must be handed to another accountable person. No unattended drop-off is allowed.</p>
        <div className="action-stack">
          <button className="primary-action" onClick={() => requestHandover("Checkpoint custodian")} type="button">Request Checkpoint Handover</button>
          <button className="ghost-action" onClick={() => requestHandover("Kwame Addo")} type="button">Request Operator-to-Operator</button>
          <button className="ghost-action" onClick={() => completeHandover("Checkpoint custodian", "CampusRide Checkpoint")} type="button">Demo: Custodian Accepted</button>
        </div>
      </div>
      <div className="panel-card">
        <strong>Safety Controls</strong>
        <div className="action-stack">
          <button className="ghost-action" onClick={operatorCheckIn} type="button">Submit 15-min Check-in</button>
          <button className="ghost-action danger-action" onClick={markVehicleOverdue} type="button">Demo: Missed Check-in</button>
        </div>
      </div>
    </section>
  );
}

function OperatorEarnings({ commission, completedCount }: { commission: number; completedCount: number }) {
  return (
    <section className="earnings-view">
      <header className="operator-top"><h1>Earnings</h1><span className="status active">Synced</span></header>
      <div className="earnings-hero"><span>Total balance</span><strong>{money(commission + 1482.5)}</strong><small>30% commission model</small></div>
      <div className="mini-grid">
        <Metric label="Total Rides" value={(completedCount + 42).toString()} />
        <Metric label="Queued Payout" value={money(commission)} />
      </div>
      <div className="panel-card">
        <strong>Weekly Overview</strong>
        <div className="bar-chart">{[45, 70, 38, 82, 58, 90, 64].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div>
      </div>
      <div className="panel-card history-list">
        <strong>Ride History</strong>
        {mockRides.slice(0, 3).map((ride) => <div key={ride.id}><span>{ride.pickup}</span><strong>{money(ride.fare * 0.3)}</strong></div>)}
      </div>
    </section>
  );
}

function AdminView({ metrics, rides, screen, setScreen, revenue, commission, vehicleSession }: {
  metrics: string[][];
  rides: Ride[];
  screen: AdminScreen;
  setScreen: (screen: AdminScreen) => void;
  revenue: number;
  commission: number;
  vehicleSession: VehicleSession;
}) {
  return (
    <section className="mobile-screen admin-mobile">
      <header className="admin-mobile-top">
        <Brand compact />
        <span className="status active">Admin</span>
      </header>
      <nav className="admin-tabs" aria-label="Admin sections">
        {(["dashboard", "rides", "payments", "operators", "fleet", "audit"] as AdminScreen[]).map((item) => (
          <button className={screen === item ? "is-active" : ""} key={item} onClick={() => setScreen(item)} type="button">{titleCase(item)}</button>
        ))}
      </nav>
      <main className="admin-main">
        {screen === "dashboard" && <AdminDashboard metrics={metrics} rides={rides} />}
        {screen === "rides" && <AdminRides rides={rides} />}
        {screen === "payments" && <AdminPayments rides={rides} revenue={revenue} commission={commission} />}
        {screen === "operators" && <AdminOperators />}
        {screen === "fleet" && <AdminFleet vehicleSession={vehicleSession} />}
        {screen === "audit" && <AdminAudit ride={rides[0]} />}
      </main>
      <MobileNav active="Home" items={["Home", "Rides", "Fleet", "Profile"]} />
    </section>
  );
}

function AdminFleet({ vehicleSession }: { vehicleSession: VehicleSession }) {
  return (
    <>
      <AdminTitle title="Vehicle Custody" subtitle="Student handover chain, check-ins, and overdue risk." />
      <div className="admin-metrics">
        <Metric label="Vehicle" value={vehicleSession.vehicle} />
        <Metric label="Custodian" value={vehicleSession.operator} />
        <Metric label="Return Due" value={vehicleSession.expectedHandoverAt} />
        <Metric label="Risk" value={titleCase(vehicleSession.risk)} />
      </div>
      <div className="admin-card">
        <VehicleCustodyCard session={vehicleSession} />
      </div>
      <div className="admin-card">
        <strong>Custody Timeline</strong>
        <div className="audit-timeline">
          {vehicleSession.events.map((event) => (
            <div key={event}><span /><strong>{event}</strong><small>Chain-of-custody event</small></div>
          ))}
        </div>
      </div>
    </>
  );
}

function AdminDashboard({ metrics, rides }: { metrics: string[][]; rides: Ride[] }) {
  return (
    <>
      <AdminTitle title="Admin Dashboard" subtitle="Platform activity, revenue, and campus ride operations." />
      <div className="admin-metrics">{metrics.map(([label, value]) => <Metric key={label} label={label} value={value} />)}</div>
      <div className="admin-grid">
        <div className="admin-card wide">
          <strong>Live Ride Monitor</strong>
          <RideTable rides={rides.slice(0, 3)} />
        </div>
        <div className="admin-card">
          <strong>Demand Heat</strong>
          <MapLayer mesh />
        </div>
      </div>
    </>
  );
}

function AdminRides({ rides }: { rides: Ride[] }) {
  return (
    <>
      <AdminTitle title="Rides Monitoring" subtitle="Search, filter, and audit every ride lifecycle." />
      <div className="admin-card">
        <div className="admin-toolbar"><button>All Rides</button><button>Active</button><button>Completed</button><input placeholder="Search Ride ID or Rider..." /></div>
        <RideTable rides={rides} />
      </div>
    </>
  );
}

function AdminPayments({ rides, revenue, commission }: { rides: Ride[]; revenue: number; commission: number }) {
  return (
    <>
      <AdminTitle title="Payment Verification" subtitle="Moolre gateway transparency and transaction auditing." />
      <div className="admin-metrics">
        <Metric label="Gross Collection" value={money(revenue)} />
        <Metric label="Operator Commission" value={money(commission)} />
        <Metric label="Pending Review" value={money(1120)} />
        <Metric label="Payout Queue" value={money(7125)} />
      </div>
      <div className="admin-card">
        <strong>Transaction Ledger</strong>
        <RideTable rides={rides} payment />
      </div>
      <div className="trust-engine"><strong>Payment Trust Engine</strong><span>Real-time gateway synchronization with Moolre infrastructure.</span></div>
    </>
  );
}

function AdminOperators() {
  const operators = ["Ama Boateng", "Alex Rivera", "Kojo Owusu", "Efua Sarpong"];
  return (
    <>
      <AdminTitle title="Fleet Management" subtitle="Operator availability, current rides, earnings, and urgent alerts." />
      <div className="admin-metrics">
        <Metric label="Active Operators" value="12" />
        <Metric label="Available" value="8" />
        <Metric label="Active Rides" value="4" />
        <Metric label="Offline" value="3" />
      </div>
      <div className="admin-card">
        <div className="admin-toolbar"><strong>Fleet Operators</strong><button>Add Operator</button></div>
        <table className="data-table"><tbody>{operators.map((operator, index) => <tr key={operator}><td><div className="avatar">{operator.slice(0, 2).toUpperCase()}</div></td><td><strong>{operator}</strong><span>Verified student operator</span></td><td><span className={index < 2 ? "status active" : "status"}>{index < 2 ? "Active" : "Available"}</span></td><td>{index < 2 ? "RID-94821-XP" : "No ride"}</td></tr>)}</tbody></table>
      </div>
    </>
  );
}

function AdminAudit({ ride }: { ride: Ride }) {
  return (
    <>
      <AdminTitle title={`Audit: ${ride.id}`} subtitle="Ride, rider, operator, and financial verification detail." />
      <div className="admin-grid">
        <div className="admin-card"><strong>Rider Details</strong><p>{ride.rider}</p><span>Verified University of Ghana student</span></div>
        <div className="admin-card"><strong>Operator Details</strong><p>{ride.operator}</p><span>{ride.vehicle} · Active fleet</span></div>
      </div>
      <div className="admin-card">
        <strong>Financial Verification</strong>
        <dl className="audit-dl">
          <div><dt>Gross Fare</dt><dd>{money(ride.fare)}</dd></div>
          <div><dt>Operator Commission</dt><dd>{money(ride.fare * 0.3)}</dd></div>
          <div><dt>Moolre Reference</dt><dd>{ride.moolreRef}</dd></div>
          <div><dt>Gateway Status</dt><dd>{titleCase(ride.paymentStatus)}</dd></div>
        </dl>
      </div>
      <div className="admin-card">
        <strong>Audit Timeline</strong>
        <div className="audit-timeline">{["Ride Requested", "Operator Accepted", "Payment Authorized", "Operator Arrived", "Ride Completed"].map((item) => <div key={item}><span /><strong>{item}</strong><small>Moolre callback verified where applicable</small></div>)}</div>
      </div>
    </>
  );
}

function AdminTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return <header className="admin-title"><div><h1>{title}</h1><p>{subtitle}</p></div><span className="status active">Demo Live</span></header>;
}

function RideTable({ rides, payment = false }: { rides: Ride[]; payment?: boolean }) {
  return (
    <table className="data-table">
      <thead><tr><th>Ride ID</th><th>Rider</th><th>Operator</th><th>Status</th><th>{payment ? "Moolre Ref" : "Route"}</th><th>Fare</th></tr></thead>
      <tbody>
        {rides.map((ride) => (
          <tr key={ride.id}>
            <td>{ride.id}</td>
            <td>{ride.rider}</td>
            <td>{ride.operator}</td>
            <td><span className={`status ${ride.status}`}>{titleCase(ride.status)}</span></td>
            <td>{payment ? ride.moolreRef : `${ride.pickup} to ${ride.dropoff}`}</td>
            <td>{money(ride.fare)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MapLayer({
  route = false,
  vehicle = false,
  mesh = false,
  focus,
  pickup = "Jean Nelson Hall",
  dropoff = "Balme Library"
}: {
  route?: boolean;
  vehicle?: boolean;
  mesh?: boolean;
  focus?: "pickup";
  pickup?: string;
  dropoff?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const pickupPoint = campusPoints[pickup] ?? campusPoints["Jean Nelson Hall"];
  const dropoffPoint = campusPoints[dropoff] ?? campusPoints["Balme Library"];

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      attributionControl: false,
      center: [pickupPoint.lng, pickupPoint.lat],
      container: containerRef.current,
      interactive: true,
      pitchWithRotate: false,
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "OpenStreetMap"
          }
        },
        layers: [
          { id: "campus-bg", type: "background", paint: { "background-color": "#edf3ec" } },
          { id: "osm", type: "raster", source: "osm", paint: { "raster-opacity": 0.82 } }
        ]
      } as maplibregl.StyleSpecification,
      zoom: focus === "pickup" ? 16 : 14.2
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    map.on("load", () => {
      map.addSource("campus-route", {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] }
      });
      map.addLayer({
        id: "campus-route-line",
        type: "line",
        source: "campus-route",
        paint: {
          "line-color": "#b80035",
          "line-width": 5,
          "line-opacity": 0.92
        },
        layout: {
          "line-cap": "round",
          "line-join": "round"
        }
      });
    });

    mapRef.current = map;
    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, [focus, pickupPoint.lat, pickupPoint.lng]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const applyMapState = () => {
      const midpoint = {
        lng: (pickupPoint.lng + dropoffPoint.lng) / 2,
        lat: (pickupPoint.lat + dropoffPoint.lat) / 2
      };
      const routeData = {
        type: "FeatureCollection",
        features: route
          ? [{
              type: "Feature",
              properties: {},
              geometry: {
                type: "LineString",
                coordinates: [
                  [pickupPoint.lng, pickupPoint.lat],
                  [midpoint.lng, midpoint.lat + 0.0022],
                  [dropoffPoint.lng, dropoffPoint.lat]
                ]
              }
            }]
          : []
      };

      const source = map.getSource("campus-route") as GeoJSONSource | undefined;
      source?.setData(routeData as never);

      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];

      if (route || focus === "pickup") {
        markersRef.current.push(createMapMarker("pickup", "P").setLngLat([pickupPoint.lng, pickupPoint.lat]).addTo(map));
        markersRef.current.push(createMapMarker("dropoff", "D").setLngLat([dropoffPoint.lng, dropoffPoint.lat]).addTo(map));
      }

      if (vehicle) {
        nearbyVehicles.forEach((point, index) => {
          markersRef.current.push(createMapMarker(index === 0 ? "vehicle active" : "vehicle", "car").setLngLat([point.lng, point.lat]).addTo(map));
        });
      }

      if (focus === "pickup") {
        map.easeTo({ center: [pickupPoint.lng, pickupPoint.lat], duration: 650, zoom: 16.4 });
        return;
      }

      if (route) {
        const bounds = new maplibregl.LngLatBounds(
          [pickupPoint.lng, pickupPoint.lat],
          [pickupPoint.lng, pickupPoint.lat]
        );
        bounds.extend([dropoffPoint.lng, dropoffPoint.lat]);
        nearbyVehicles.forEach((point) => vehicle && bounds.extend([point.lng, point.lat]));
        map.fitBounds(bounds, { duration: 650, padding: { top: 88, right: 54, bottom: 330, left: 54 }, maxZoom: 15.4 });
        return;
      }

      map.easeTo({ center: [pickupPoint.lng, pickupPoint.lat], duration: 650, zoom: mesh ? 13.6 : 14.2 });
    };

    if (map.loaded()) applyMapState();
    else map.once("load", applyMapState);
  }, [dropoffPoint.lat, dropoffPoint.lng, focus, mesh, pickupPoint.lat, pickupPoint.lng, route, vehicle]);

  return <div className={`map-layer maplibre-layer${focus ? ` ${focus}-focus` : ""}`} ref={containerRef} />;
}

function createMapMarker(kind: string, label: string) {
  const marker = document.createElement("div");
  marker.className = `campus-map-marker ${kind}`;
  marker.textContent = label === "car" ? "" : label;
  if (label === "car") {
    marker.innerHTML = "<span></span>";
  }
  return new maplibregl.Marker({ element: marker, anchor: "center" });
}

function RouteLine({ pickup, dropoff, inverted = false }: { pickup: string; dropoff: string; inverted?: boolean }) {
  return (
    <div className={inverted ? "route-line inverted" : "route-line"}>
      <div className="route-markers" aria-hidden="true">
        <span className="route-dot pickup-dot" />
        <span className="route-rail" />
        <span className="route-dot drop-dot" />
      </div>
      <div className="route-copy">
        <div><small>Pickup</small><strong>{pickup}</strong></div>
        <div><small>Drop-off</small><strong>{dropoff}</strong></div>
      </div>
    </div>
  );
}

function OperatorCard({ ride }: { ride: Ride }) {
  return (
    <div className="operator-card">
      <div className="avatar">AB</div>
      <div><strong>{ride.operator}</strong><span>{ride.vehicle} · 4.9 rating</span></div>
      <button type="button"><Icon name="call" /></button>
    </div>
  );
}

function VehicleCustodyCard({ session, onOpen }: { session: VehicleSession; onOpen?: () => void }) {
  return (
    <div className="panel-card custody-card">
      <div className="custody-head">
        <div>
          <strong>{session.vehicle}</strong>
          <span>{session.operator} has custody</span>
        </div>
        <span className={`status ${session.status}`}>{titleCase(session.status)}</span>
      </div>
      <dl className="audit-dl compact-dl">
        <div><dt>Picked up</dt><dd>{session.pickupLocation}</dd></div>
        <div><dt>Released by</dt><dd>{session.pickupCustodian}</dd></div>
        <div><dt>Window</dt><dd>{session.pickedUpAt} - {session.expectedHandoverAt}</dd></div>
        <div><dt>Last check-in</dt><dd>{session.lastCheckIn}</dd></div>
        <div><dt>Handover target</dt><dd>{session.handoverTarget}</dd></div>
      </dl>
      {onOpen && <button className="ghost-action" onClick={onOpen} type="button">Manage handover</button>}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="metric-card"><span>{label}</span><strong>{value}</strong></div>;
}

function navIcon(item: string) {
  const lookup: Record<string, string> = {
    Home: "home",
    Activity: "clock",
    Wallet: "wallet",
    Profile: "profile",
    Ride: "car",
    Rides: "car",
    Fleet: "shield",
    Earnings: "wallet"
  };
  return lookup[item] ?? "circle";
}

function MobileNav({ active, items = ["Home", "Ride", "Activity", "Profile"] }: { active: string; items?: string[] }) {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {items.map((item) => <span className={active === item ? "active" : ""} key={item}><Icon name={navIcon(item)} />{item}</span>)}
    </nav>
  );
}
