import { useEffect, useState } from "react";

import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  MapPin,
  Search,
  UserRound,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchHomeLatestJobs } from "../../features/jobs/jobsThunks";
import { selectHomeLatestJobs } from "../../features/jobs/jobsSlice";

import CompanyLogo from "../../components/common/CompanyLogo";

import Button from "../../components/ui/Button";

import { Card, CardBody } from "../../components/ui/Card";

import EmptyState from "../../components/ui/EmptyState";
import Pill from "../../components/ui/Pill";
import SectionError from "../../components/ui/SectionError";
import Skeleton from "../../components/ui/Skeleton";

import { BASE_INPUT_CLASS_NAME } from "../../components/ui/TextInput";

import formatJobMetadata from "../../utils/formatJobMetadata";
import { formatRelativePostedDate } from "../../utils/formatDate";

const QUICK_FILTERS = [
  { label: "Remote", to: "/jobs?workplaceType=remote" },
  { label: "Hybrid", to: "/jobs?workplaceType=hybrid" },
  { label: "Full time", to: "/jobs?employmentType=full-time" },
  { label: "Internship", to: "/jobs?employmentType=internship" },
];

const SectionHeading = ({ label, title, description }) => (
  <header className="max-w-2xl">
    {label && (
      <p className="text-xs font-medium leading-5 text-blue-600">{label}</p>
    )}
    <h2 className="mt-1 text-2xl font-semibold leading-8 tracking-tight text-slate-950 sm:text-3xl">
      {title}
    </h2>
    {description && (
      <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
        {description}
      </p>
    )}
  </header>
);

const AudienceCard = ({ icon: Icon, title, description, tone }) => (
  <Card>
    <CardBody className="flex h-full flex-col items-center text-center">
      <div className="flex w-full flex-col items-center gap-3">
        <div
          className={[
            "grid h-11 w-11 shrink-0 place-items-center rounded-xl",
            tone,
          ].join(" ")}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 max-w-md">
          <h2 className="text-lg font-semibold leading-7 text-slate-950">
            {title}
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {description}
          </p>
        </div>
      </div>
      <Button as={Link} to="/register" className="mt-auto w-full max-w-xs">
        Get started
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </CardBody>
  </Card>
);

const LatestJobSkeleton = () => {
  return (
    <Card>
      <CardBody>
        <div className="flex items-start gap-3">
          <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />

          <div className="min-w-0 flex-1">
            <Skeleton className="h-4 w-44 max-w-full" />
            <Skeleton className="mt-2 h-3 w-32" />
          </div>
        </div>

        <Skeleton className="mt-5 h-4 w-64 max-w-full" />

        <div className="mt-4 flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-9 w-24" />
        </div>
      </CardBody>
    </Card>
  );
};

const LatestJobCard = ({ job }) => {
  const jobId = job._id || job.id;

  const companyName = job.companyId?.name || "Company unavailable";

  const skills = Array.isArray(job.skills) ? job.skills.slice(0, 3) : [];

  return (
    <Card as="article" variant="interactive" className="h-full">
      <CardBody className="flex h-full flex-col">
        <div className="flex min-w-0 items-start gap-3">
          <CompanyLogo company={job.companyId} name={companyName} size="md" />

          <div className="min-w-0">
            <h3 className="wrap-break-word text-base font-semibold leading-6 text-slate-950">
              {job.title}
            </h3>

            <p className="mt-0.5 wrap-break-word text-sm leading-5 text-slate-500">
              {companyName}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-xs leading-5 text-slate-500">
          {job.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />

              {job.location}
            </span>
          )}

          {job.employmentType && (
            <span className="inline-flex items-center gap-1">
              <BriefcaseBusiness className="h-3.5 w-3.5" aria-hidden="true" />
              {formatJobMetadata(job.employmentType)}
            </span>
          )}
        </div>

        {skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Pill key={skill} variant="blue" size="xs">
                {skill}
              </Pill>
            ))}

            {job.skills.length > skills.length && (
              <Pill size="xs">+{job.skills.length - skills.length}</Pill>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="text-xs leading-5 text-slate-500">
            {formatRelativePostedDate(job.createdAt)}
          </p>

          <Button as={Link} to={`/jobs/${jobId}`} variant="secondary" size="xs">
            View job
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

const LatestJobsSection = () => {
  const dispatch = useAppDispatch();
  const latestJobsState = useAppSelector(selectHomeLatestJobs);
  const { data: jobs, status, error: errorMessage } = latestJobsState;
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    dispatch(fetchHomeLatestJobs());
  }, [dispatch, loadAttempt]);

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          label="Latest opportunities"
          title="Recently published jobs"
          description="Explore the latest open roles published by companies using HireFlow."
        />

        <Button
          as={Link}
          to="/jobs"
          variant="secondary"
          className="w-full sm:w-auto"
        >
          Browse all jobs
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      {status === "loading" && (
        <div
          aria-busy="true"
          aria-live="polite"
          className="mt-6 grid gap-4 lg:grid-cols-3"
        >
          <span className="sr-only">Loading latest jobs</span>

          {Array.from({
            length: 3,
          }).map((_, index) => (
            <LatestJobSkeleton key={index} />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="mt-6">
          <SectionError
            title="Could not load latest jobs"
            message={errorMessage}
            onRetry={() =>
              setLoadAttempt((currentAttempt) => currentAttempt + 1)
            }
          />
        </div>
      )}

      {status === "success" && jobs.length === 0 && (
        <div className="mt-6">
          <EmptyState
            size="compact"
            icon={BriefcaseBusiness}
            title="No open jobs yet"
            description="New opportunities will appear here when companies publish jobs."
            action={
              <Button as={Link} to="/jobs" variant="secondary">
                Open jobs page
              </Button>
            }
          />
        </div>
      )}

      {status === "success" && jobs.length > 0 && (
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {jobs.map((job) => (
            <LatestJobCard key={job._id || job.id} job={job} />
          ))}
        </div>
      )}
    </section>
  );
};

const HomePage = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("search", keyword.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    const queryString = params.toString();
    navigate(queryString ? `/jobs?${queryString}` : "/jobs");
  };

  return (
    <div className="grid gap-10 pb-8 pt-6">
      <section className="rounded-2xl border border-slate-200 bg-white px-5 py-10 sm:px-8 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-4xl text-center">
          <p className="text-sm font-medium text-blue-600">
            Jobs and hiring in one place
          </p>
          <h1 className="mx-auto mt-2 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Find the right opportunity or the right candidate.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Search open roles, manage applications, and keep your hiring
            workflow organised with HireFlow.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto mt-7 grid max-w-4xl gap-3 rounded-xl bg-slate-50 p-3 text-left sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_auto]"
          >
            <div className="relative min-w-0">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="home-keyword" className="sr-only">
                Job title, keyword, or skill
              </label>
              <input
                id="home-keyword"
                type="search"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="Job title, keyword, or skill"
                className={[BASE_INPUT_CLASS_NAME, "pl-10"].join(" ")}
              />
            </div>

            <div className="relative min-w-0">
              <MapPin
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="home-location" className="sr-only">
                Location
              </label>
              <input
                id="home-location"
                type="search"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Location or Remote"
                className={[BASE_INPUT_CLASS_NAME, "pl-10"].join(" ")}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full sm:col-span-2 lg:col-span-1 lg:w-auto"
            >
              Search jobs
            </Button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-xs font-medium text-slate-500">
              Popular filters:
            </span>
            {QUICK_FILTERS.map((filter) => (
              <Link
                key={filter.label}
                to={filter.to}
                className="inline-flex min-h-9 items-center rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {filter.label}
              </Link>
            ))}
          </div>

          <Button as={Link} to="/jobs" variant="secondary" className="mx-auto mt-6">
            Browse all jobs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <section className="grid items-stretch gap-5 lg:grid-cols-2">
        <AudienceCard
          icon={UserRound}
          title="For candidates"
          description="Create your profile, manage your resume, discover jobs, and track your applications."
          tone="bg-blue-50 text-blue-700"
        />
        <AudienceCard
          icon={Building2}
          title="For companies"
          description="Set up your company profile, publish jobs, and review applications from one workspace."
          tone="bg-violet-50 text-violet-700"
        />
      </section>

      <LatestJobsSection />
    </div>
  );
};

export default HomePage;
