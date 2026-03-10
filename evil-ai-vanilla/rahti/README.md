# Rahti (OpenShift) Deployment — EVIL-AI Research Platform

This directory contains Kubernetes/OpenShift manifests for deploying the EVIL-AI Research Platform on [CSC Rahti 2](https://rahti.csc.fi/).

**Namespace:** `2017976`
**Registry:** `image-registry.apps.2.rahti.csc.fi/2017976/`

---

## Prerequisites

- `oc` CLI installed ([download](https://docs.okd.io/latest/cli_reference/openshift_cli/getting-started-cli.html))
- Access to the CSC Rahti 2 project `2017976`
- Docker (or Podman) for building images

---

## 1. Login

```bash
# Login to Rahti (opens browser for authentication)
oc login https://api.2.rahti.csc.fi:6443

# Login to the internal image registry
oc registry login
```

---

## 2. Build and Push Images

```bash
# Web frontend
docker build -t image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-web:latest ./web
docker push image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-web:latest

# RAG API
docker build -t image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-rag:latest ./rag-api
docker push image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-rag:latest

# CMS
docker build -t image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-cms:latest ./cms
docker push image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-cms:latest
```

---

## 3. Create Secrets

Copy the secrets example and fill in real values:

```bash
cp rahti/secrets.yaml.example rahti/secrets.yaml
# Edit rahti/secrets.yaml with your actual credentials
```

Apply the secret:

```bash
oc apply -f rahti/secrets.yaml
```

> **Warning:** Never commit `rahti/secrets.yaml` to version control. Only `secrets.yaml.example` should be tracked.

---

## 4. Apply All Manifests

```bash
# Apply everything in the rahti/ directory (excluding the secrets example)
oc apply -f rahti/vectorstore-pvc.yaml
oc apply -f rahti/redis-deployment.yaml
oc apply -f rahti/redis-service.yaml
oc apply -f rahti/rag-api-deployment.yaml
oc apply -f rahti/rag-api-service.yaml
oc apply -f rahti/cms-deployment.yaml
oc apply -f rahti/cms-service.yaml
oc apply -f rahti/cms-route.yaml
oc apply -f rahti/umami-deployment.yaml
oc apply -f rahti/umami-service.yaml
oc apply -f rahti/web-deployment.yaml
oc apply -f rahti/web-service.yaml
oc apply -f rahti/web-route.yaml
```

Or apply all at once:

```bash
oc apply -f rahti/
```

---

## 5. Restart Deployments (after pushing new images)

```bash
oc rollout restart deployment/web -n 2017976
oc rollout restart deployment/rag-api -n 2017976
oc rollout restart deployment/cms -n 2017976
oc rollout restart deployment/redis -n 2017976
oc rollout restart deployment/umami -n 2017976
```

---

## 6. Check Status

```bash
# View all pods
oc get pods -n 2017976

# View all services
oc get svc -n 2017976

# View routes (public URLs)
oc get routes -n 2017976

# View logs for a specific pod
oc logs deployment/web -n 2017976
oc logs deployment/rag-api -n 2017976
oc logs deployment/cms -n 2017976

# Describe a deployment for debugging
oc describe deployment/rag-api -n 2017976
```

---

## Architecture Overview

| Service  | Internal Port | External URL                                  | Access     |
|----------|---------------|-----------------------------------------------|------------|
| web      | 3000          | https://vanilla-2017976.2.rahtiapp.fi         | Public     |
| cms      | 3001          | https://cms-2017976.2.rahtiapp.fi             | Public     |
| rag-api  | 8000          | (ClusterIP only — internal)                   | Internal   |
| redis    | 6379          | (ClusterIP only — internal)                   | Internal   |
| umami    | 3000          | (ClusterIP only — internal)                   | Internal   |

The web frontend communicates with `rag-api` and `cms` via internal ClusterIP services. The database is hosted externally on CSC Pukki (managed PostgreSQL).
