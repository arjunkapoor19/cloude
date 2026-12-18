import Image from "next/image";

const jobs = [
  {
    company: "LambdaTest",
    logo: "/lambdatest.svg",
    role: "DevOps Engineer Intern",
    dates: "Dec 2025 – Mar 2026",
    location: "Noida · Remote",
    work: (
      <>
        I brought <strong>23+ CloudFront distributions</strong> and S3 resources under Terraform
        management. I also automated DNS changes for the move to TestMuAI and helped launch
        LambdaTest’s AI agent on AWS.
      </>
    ),
  },
  {
    company: "Catalyst IQ",
    logo: "/catalyst-iq.png",
    role: "Software Development Intern",
    dates: "May – Sep 2025",
    location: "Gurgaon",
    work: (
      <>
        I built Python services for a recruiting platform, connected external APIs and improved
        the pipelines that prepared data for machine learning. This helped <strong>reduce hiring
        cycle time by 65%</strong>.
      </>
    ),
  },
];

export default function Experience() {
  return (
    <div className="internships">
      {jobs.map(job => (
        <article key={job.company}>
          <div className="company-logo">
            <Image src={job.logo} alt={job.company} fill unoptimized />
          </div>
          <div className="job-details">
            <h3>{job.role}</h3>
            <p className="job-period">{job.dates} · {job.location}</p>
            <p>{job.work}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
