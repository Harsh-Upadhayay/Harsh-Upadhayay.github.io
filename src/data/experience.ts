import type { Experience } from '../types';

export const experiences: Experience[] = [
  {
    company: "SMS DataTech",
    location: "Tokyo, Japan",
    role: "Backend & Cloud Engineer (intern until Sep 2024)",
    start: "July 2023",
    end: "Present",
    projects: [
      {
        name: "PWM: Internal Password Manager",
        summary: "Company-wide password manager, launched in November 2026. I built it end to end: backend, encryption, infrastructure and CI/CD.",
        team: "Sole engineer",
        tech: ["Python", "Django", "Django REST Framework", "AWS KMS", "Terraform", "ECS", "RDS", "CloudTrail", "GitHub Actions", "pytest"],
        highlights: [
          "Built the Django/DRF backend in Python end to end: REST API, encryption and audit logic, and scheduled jobs.",
          "Encrypted every record with AWS KMS envelope encryption and made TOTP 2FA mandatory.",
          "Wrote a daily CloudTrail reconciliation that makes every decryption attributable.",
          "Provisioned it with Terraform: ECS, RDS with enforced TLS, KMS and least-privilege IAM.",
          "Gated every PR in GitHub Actions on Ruff, mypy and 282 pytest tests.",
          "Wrote the AWS threat model and 26 architecture decision records."
        ]
      },
      {
        name: "ScrapingAI: B2B SaaS Data-Extraction API",
        summary: "A distributed, AI-powered scraping suite. I co-designed the architecture with 2 engineers and own its AWS infrastructure and CI/CD.",
        team: "About 12 engineers",
        tech: ["Python", "Django", "Django REST Framework", "Celery", "RabbitMQ", "AWS CDK", "ECS Fargate Spot", "Lambda", "ALB", "SSM", "GitHub Actions"],
        highlights: [
          "Owned its AWS infrastructure in CDK (ECS Fargate, ALB, SSM) and built Python API features in the Django/DRF backend.",
          "Built the Celery task layer: per-module queues and routing generated from one task map, late acks with requeue on worker loss, soft and hard time limits, and retries with backoff and jitter.",
          "Made the async pipeline fault tolerant on RabbitMQ quorum queues, parking poison messages after a delivery limit instead of letting crashed tasks loop forever.",
          "Cut idle compute to zero with a Lambda autoscaler that scales 4 Fargate Spot worker tiers from queue depth.",
          "Saved $300+/month in NAT charges by routing ECR image pulls through an S3 gateway endpoint.",
          "Reviewed and merged 104 PRs, 50 of them from 9 teammates, the second most on the team."
        ]
      },
      {
        name: "AWS Administration & Cost Optimisation",
        summary: "Primary cloud administrator for the engineering team. Cut AWS spend by $1,300+/month in total, including the $300+ NAT saving on ScrapingAI.",
        team: "2 Administrators",
        tech: ["Savings Plans", "Graviton", "Fargate Spot", "Aurora", "S3 Glacier", "CloudFront", "IAM", "Lambda", "API Gateway", "Terraform", "Slack"],
        highlights: [
          "Cut AWS spend by $1,000+/month with Savings Plans, a Graviton migration and Spot.",
          "Halved RDS cost by shrinking a 1.2 TB Aurora table 83% with a batched deletion and zero downtime.",
          "Exported the full Aurora snapshot to S3 Glacier Deep Archive to meet data-retention requirements.",
          "Built CostBot (Slack, API Gateway, Lambda, Terraform, 128 tests) to give sales per-project AWS costs.",
          "Led incident response for live outages across CloudFront, S3, and EC2."
        ]
      },
      {
        name: "PoGo Internal Monitoring Tool",
        summary: "Internal monitoring and alerting platform for a distributed web scraping infrastructure (20+ servers, 40+ concurrent spiders).",
        team: "2 Backend Developers",
        tech: ["Django", "Apache Kafka", "PostgreSQL"],
        highlights: [
          "Co-architected the initial system; built backend and database using Django to ingest and normalise Scrapy logs.",
          "Upgraded to an async metric collection pipeline with Apache Kafka for scalable throughput.",
          "Cut MTTD from 1 day to under a minute with push metrics on Kafka and automated alerts against 7-day averages.",
          "Eliminated all client-reported escaped defects by automating sample-data verification.",
          "Decreased MTTR by 30 min per incident via centralised collection stats and logs.",
          "Dropped code-update verification time from 30 min → 1 min through consolidated report generation.",
          "Built a server resource dashboard (CPU/RAM/Disk, 14-day history), cutting monitoring time from 3 hrs → 5 min."
        ]
      },
      {
        name: "Enterprise Data Extraction Pipeline — Sony Group",
        summary: "Full ownership of a legacy (2019) web scraping infrastructure delivering continuous analytics to Sony — 14 media and e-commerce targets.",
        team: "1 Lead Engineer, 1 Associate",
        tech: ["Python", "Scrapy", "Django", "Celery", "AWS S3"],
        highlights: [
          "Managed day-to-day operations and maintenance; ensured reliable daily/weekly delivery of normalised datasets.",
          "Rewrote 6 major scrapers from scratch as part of an incremental refactoring strategy.",
          "Achieved a 95% reduction in execution runtime for refactored modules through architectural simplification.",
          "Eliminated redundant Django/Celery/database steps by migrating normalisation logic into Scrapy pipelines.",
          "Onboarded and trained a new full-time engineer to take over project operations."
        ]
      },
      {
        name: "Client Data Extraction Project — Amazon",
        summary: "Maintained and expanded a production scraping pipeline for Amazon during the internship period.",
        team: "1 Intern, 1 FTE",
        tech: ["Python", "Scrapy"],
        highlights: [
          "Debugged broken scrapers and resolved client-reported data issues alongside a full-time engineer.",
          "Independently managed a major mid-project spec change, migrating pipelines to new source websites.",
          "Developed new Scrapy spiders from scratch to accommodate an additional required data source.",
          "Automated previously manual data-collection workflows, reducing manual overhead."
        ]
      }
    ]
  },
  {
    company: "OutScale",
    location: "Remote",
    role: "DSA Mentor",
    start: "May 2023",
    end: "Aug 2023",
    highlights: [
      "Mentored students on Data Structures and Algorithms through detailed code reviews and written feedback."
    ]
  }
];
