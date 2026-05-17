# ☸️ Kubernetes Commands Cheatsheet
> All commands learned during the DevOps journey

---

## 🐳 Cluster & Setup

```bash
# Create a Kind cluster
kind create cluster

# Delete a Kind cluster
kind delete cluster

# Create cluster with config file
kind create cluster --config kind-config.yaml
```

---

## 📦 Pods

```bash
# Get all pods
kubectl get pods

# Watch pods in real time
kubectl get pods -w

# Get pods with more details
kubectl get pods -o wide

# Describe a pod (great for debugging)
kubectl describe pod <pod-name>

# Delete a pod
kubectl delete pod <pod-name>

# Delete all pods
kubectl delete pods --all
```

---

## 🚀 Deployments

```bash
# Create a deployment
kubectl create deployment my-dep --image=nginx

# Create deployment with replicas
kubectl create deployment my-dep --image=nginx --replicas=3

# Dry run — preview YAML without applying
kubectl create deployment my-dep --image=nginx --dry-run=client -o yaml

# Save dry run output to a file
kubectl create deployment my-dep --image=nginx --dry-run=client -o yaml > deployment.yaml

# Apply a YAML file
kubectl apply -f deployment.yaml

# Delete using YAML file
kubectl delete -f deployment.yaml

# Scale a deployment
kubectl scale deployment my-dep --replicas=3

# Get all deployments
kubectl get deployment
```

---

## 🔗 Services

```bash
# Expose deployment as NodePort
kubectl expose deployment my-dep --port=80 --type=NodePort

# Expose deployment as ClusterIP
kubectl expose deployment my-dep --port=80 --target-port=80 --type=ClusterIP --name=my-dep-service

# Expose deployment as NodePort with name
kubectl expose deployment my-dep --port=80 --target-port=80 --type=NodePort --name=my-dep-service

# Patch service to fix NodePort number
kubectl patch service my-dep-service -p '{"spec":{"ports":[{"port":80,"targetPort":80,"nodePort":30080}]}}'

# Get all services
kubectl get service
```


---

## 🌐 Port Forwarding (Kind friendly)

```bash
# Forward service port to localhost
kubectl port-forward service/my-dep-service 8080:80

# Forward pod port to localhost
kubectl port-forward pod/<pod-name> 8080:80

# Access app at
# http://localhost:8080
```

---

## 🔍 Debugging & Inspection

```bash
# Get pods, services together
kubectl get pods,svc

# Get pods, services, ingress together
kubectl get pods,svc,ingress

# Describe a pod (check Events section!)
kubectl describe pod <pod-name>

# Get events sorted by time
kubectl get events --sort-by=.metadata.creationTimestamp
```

---

## 📋 General kubectl Syntax

```
kubectl  <verb>    <resource-type>  <name>
kubectl  get       pod              nginx
kubectl  delete    pod              nginx
kubectl  describe  pod              nginx
```

---

## 💡 Quick Reference — Service Types

| Type | Use Case |
|---|---|
| `ClusterIP` | Internal only (default) |
| `NodePort` | External access via port |
| `LoadBalancer` | Cloud production use |

---

## 🧠 Key Concepts Learned

| Concept | What it means |
|---|---|
| **Pod** | Smallest unit in K8s, runs your container |
| **Deployment** | Manages pods, provides self-healing & scaling |
| **ReplicaSet** | Ensures N copies of pod are always running |
| **Service** | Exposes pods to network traffic |
| **NodePort** | Maps a port on the node to a pod |
| **Port Forwarding** | Tunnels localhost traffic to a pod/service |
| **dry-run=client** | Simulates command without applying to cluster |
| **-o yaml** | Outputs resource as YAML |

---

> 🚀 Keep building! Next up → Ingress, ConfigMaps, Secrets & HPA

![alt text](image.png)

kubectl port-forward service/express-service 3000:3000
