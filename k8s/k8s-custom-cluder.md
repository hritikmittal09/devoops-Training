# 🐳 Custom Docker Image → Kubernetes Cheatsheet

---

## Your Full Flow

```
Your Code
    ↓  docker build
Custom Image
    ↓  2 ways
    ├── kind load (local)
    └── docker push (production)
          ↓
    Kubernetes Cluster
          ↓
    Deployment → Pod → Service
          ↓
    http://localhost:8080 🎉
```

---

## Step 1 — Create Your App & Dockerfile

```
my-app/
  ├── index.html
  └── Dockerfile
```

**index.html**
```html
<h1>Hello from my custom image! 🚀</h1>
```

**Dockerfile**
```dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
```

---

## Step 2 — Build Custom Image

```bash
# Build image
docker build -t my-app:v1 .

# Verify image created
docker images
```

---

## 🖥️ WAY 1 — Local (Kind) No Internet

```bash
# Load image into Kind cluster
kind load docker-image my-app:v1

# Verify image loaded
docker exec -it kind-control-plane crictl images
```

```bash
# Create deployment with local image
kubectl create deployment my-app --image=my-app:v1

# Important! Tell K8s don't pull from internet
kubectl patch deployment my-app -p \
'{"spec":{"template":{"spec":{"containers":[{"name":"my-app","imagePullPolicy":"Never"}]}}}}'

# Expose & access
kubectl expose deployment my-app --port=80 --type=NodePort
kubectl port-forward service/my-app 8080:80
```

Open → `http://localhost:8080` 🎉

---

## 🌍 WAY 2 — Production (Docker Hub)

```bash
# Step 1 — Login to Docker Hub
docker login

# Step 2 — Tag your image
docker tag my-app:v1 yourdockerhubname/my-app:v1

# Step 3 — Push to Docker Hub
docker push yourdockerhubname/my-app:v1

# Step 4 — Deploy to K8s (pulls from Docker Hub automatically)
kubectl create deployment my-app --image=yourdockerhubname/my-app:v1

# Step 5 — Expose & access
kubectl expose deployment my-app --port=80 --type=NodePort
kubectl port-forward service/my-app 8080:80
```

Open → `http://localhost:8080` 🎉

---

## Update Your App (New Version)

```bash
# Build new version
docker build -t my-app:v2 .

# Local (Kind)
kind load docker-image my-app:v2
kubectl set image deployment/my-app my-app=my-app:v2

# Production (Docker Hub)
docker tag my-app:v2 yourdockerhubname/my-app:v2
docker push yourdockerhubname/my-app:v2
kubectl set image deployment/my-app my-app=yourdockerhubname/my-app:v2
```

---

## Verify Everything Working

```bash
# Check pods running
kubectl get pods

# Check deployment
kubectl get deployment

# Check service
kubectl get svc

# Debug if pod not starting
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

---

## ImagePullPolicy — Important!

| Policy | Meaning |
|---|---|
| `Never` | Use local image only (Kind) |
| `IfNotPresent` | Use local if exists, else pull |
| `Always` | Always pull from registry (Production) |

```bash
# Set pull policy
kubectl patch deployment my-app -p \
'{"spec":{"template":{"spec":{"containers":[{"name":"my-app","imagePullPolicy":"Never"}]}}}}'
```

---

## Local vs Production Comparison

| | Local (Kind) | Production |
|---|---|---|
| **Image Storage** | Your laptop | Docker Hub |
| **Load image** | `kind load` | `docker push` |
| **Pull Policy** | `Never` | `Always` |
| **Access** | `port-forward` | LoadBalancer / Ingress |
| **Cost** | Free | Free (Docker Hub basic) |

---

## Common Errors & Fixes

```bash
# ❌ ErrImagePull / ImagePullBackOff
# K8s trying to pull from internet but image not there
# Fix:
kubectl patch deployment my-app -p \
'{"spec":{"template":{"spec":{"containers":[{"name":"my-app","imagePullPolicy":"Never"}]}}}}'

# ❌ CrashLoopBackOff
# App crashing inside container
# Fix: check logs
kubectl logs <pod-name>

# ❌ Pending pod
# Image not loaded into Kind
# Fix:
kind load docker-image my-app:v1
```

---

## Quick Commands Summary

```bash
docker build -t my-app:v1 .                          # Build image
docker tag my-app:v1 yourname/my-app:v1              # Tag for Hub
docker push yourname/my-app:v1                        # Push to Hub
kind load docker-image my-app:v1                      # Load to Kind
kubectl create deployment my-app --image=my-app:v1    # Deploy
kubectl expose deployment my-app --port=80            # Expose
kubectl port-forward service/my-app 8080:80           # Access
kubectl set image deployment/my-app my-app=my-app:v2  # Update
kubectl logs <pod-name>                               # Debug
kubectl describe pod <pod-name>                       # Inspect
```

---

> 🚀 Next Step → Push to Docker Hub + GitHub Actions to auto build & deploy on every `git push`!