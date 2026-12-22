import type { Skills } from '../types';

export const skills: Skills = {
  languages: {
    primary: [
      "Python",
      "SQL"
    ],
    proficient: [
      "Go",
      "C++"
    ]
  },
  frameworks_and_libraries: [
    "Django",
    "Django REST Framework",
    "Celery",
    "Scrapy",
    "FastAPI",
    "pytest",
    "Pydantic",
    "Playwright",
    "boto3",
    "Pandas"
  ],
  databases: [
    "PostgreSQL",
    "MySQL",
    "Amazon Aurora",
    "Redis"
  ],
  message_queues: [
    "RabbitMQ",
    "Apache Kafka"
  ],
  cloud_and_devops: {
    aws: [
      "ECS Fargate",
      "ECR",
      "Lambda",
      "API Gateway",
      "ALB",
      "CloudFront",
      "Route 53",
      "VPC",
      "S3",
      "EFS",
      "RDS / Aurora",
      "KMS",
      "CloudTrail",
      "IAM",
      "SSM",
      "Secrets Manager",
      "EventBridge",
      "CloudWatch"
    ],
    containers: [
      "Docker"
    ],
    ci_cd: [
      "GitHub Actions",
      "Terraform",
      "AWS CDK"
    ],
    homelab: ["Kubernetes (k3s)", "Argo CD", "Helm", "Ansible", "Longhorn", "Traefik", "cert-manager", "Proxmox"],
    other: [
      "Prometheus",
      "Grafana",
      "Loki"
    ]
  }
};
