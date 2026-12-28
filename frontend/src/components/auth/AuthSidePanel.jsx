import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  FileText,
  Mail,
  Search,
  ShieldCheck,
  UserRound,
} from "lucide-react";

const CONTENT_BY_VARIANT = {
  login: {
    badge: "Jobs and hiring in one place",
    title: "Connect opportunities with the right people.",
    description:
      "HireFlow gives candidates and hiring teams one focused workspace for jobs and applications.",
    features: [
      { icon: Search, label: "Discover jobs" },
      { icon: BriefcaseBusiness, label: "Manage hiring" },
      { icon: CheckCircle2, label: "Track progress" },
    ],
  },
  candidate: {
    badge: "Candidate registration",
    title: "Keep your job search organised.",
    description:
      "Create your profile, manage your resume, discover opportunities, and track applications.",
    features: [
      { icon: UserRound, label: "Complete your profile" },
      { icon: FileText, label: "Review resume insights" },
      { icon: Search, label: "Find relevant jobs" },
    ],
  },
  company: {
    badge: "Company admin registration",
    title: "Manage hiring from one workspace.",
    description:
      "Set up your company profile, publish jobs, and review applications in one place.",
    features: [
      { icon: Building2, label: "Company workspace" },
      { icon: BriefcaseBusiness, label: "Publish jobs" },
      { icon: UserRound, label: "Review applicants" },
    ],
  },
  recovery: {
    badge: "Secure account recovery",
    title: "Get back to your HireFlow account.",
    description:
      "Use your registered email to securely restore access to your account.",
    features: [
      { icon: Mail, label: "Registered email" },
      { icon: ShieldCheck, label: "Secure reset link" },
      { icon: CheckCircle2, label: "Choose a new password" },
    ],
  },
  verification: {
    badge: "Email verification",
    title: "Confirm your email and activate your account.",
    description:
      "Email verification helps protect your account and unlock your HireFlow workspace.",
    features: [
      { icon: Mail, label: "Verification email" },
      { icon: ShieldCheck, label: "Confirm your email" },
      { icon: CheckCircle2, label: "Activate your account" },
    ],
  },
};

const AuthSidePanel = ({ variant = "login" }) => {
  const content = CONTENT_BY_VARIANT[variant] || CONTENT_BY_VARIANT.login;

  return (
    <div className="flex h-full min-h-60 w-full flex-col justify-center">
      <div className="mx-auto w-full max-w-lg">
        <p className="inline-flex items-center rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-blue-700 shadow-sm backdrop-blur">
          {content.badge}
        </p>

        <h1 className="mt-5 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[2.65rem]">
          {content.title}
        </h1>

        <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
          {content.description}
        </p>

        <div className="mt-7 grid max-w-md gap-2.5">
          {content.features.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-white/80 bg-white/65 px-3 py-2.5 shadow-sm backdrop-blur"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium leading-5 text-slate-700">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 border-t border-slate-200/70 pt-5 text-sm font-semibold text-slate-700">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-sm font-bold text-white">
            H
          </span>
          HireFlow
        </div>
      </div>
    </div>
  );
};

export default AuthSidePanel;
