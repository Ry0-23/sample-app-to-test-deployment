# Node.js EC2 Production Playground

A sleek, dynamic system dashboard designed specifically as a sample application to learn AWS EC2 website deployments.

## Why this app is perfect for EC2 Deployment Practice:

1. **Dynamic Porting:** The backend checks the environment for bindings via `process.env.PORT || 3000`. This allows a seamless transition when moving the code to a Linux environment or running a proxy.
2. **Production Structure:** The server acts as a unified hub! `express.static()` serves the static frontend pages (`index.html`, `styles.css`) under the same process as the backend. This means you don't need multiple complex processes to run your full app.
3. **API Logic:** The frontend Javascript fetches data via **relative paths** (`fetch('/api/data')`). This brilliant pattern guarantees your frontend can contact your backend without hard-coded IPs or restrictive CORS barriers, no matter what environment it's running in.

---

## Deployment Instructions (Ubuntu EC2 Server)

Once you have provisioned an Ubuntu EC2 instance and securely connected using SSH (e.g. `ssh -i key.pem ubuntu@public-ip`), execute these commands step-by-step:

### 1. Update the Linux Packages
```bash
sudo apt update
sudo apt upgrade -y
```

### 2. Install Node.js
Using NodeSource to get a modern version of Node.js:
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```
Verify the installation worked:
```bash
node -v
npm -v
```

### 3. Transfer the Code
You can clone this code using Git, but if you don't have this on Github, you can securely copy (SCP) the files from your local computer to the EC2 machine:
```bash
# Run this on your LOCAL computer, not the EC2 instance
scp -i /path/to/your-key.pem -r .\sample-application-to-learn-learn-deployment ubuntu@<your-ec2-ip>:/home/ubuntu/
```

### 4. Install Dependencies
Change directories into the app and install Express:
```bash
cd sample-application-to-learn-learn-deployment
npm install
```

### 5. Run the Application Using PM2
We use process managers so the server stays on after we disconnect our SSH tunnel.

Install PM2 globally:
```bash
sudo npm install pm2 -g
```

Launch the Node task:
```bash
pm2 start npm --name "ec2-dashboard" -- start
```
*(You can verify it is running with `pm2 status`)*

### 6. Security Group / Firewall Rules
Your server is now actively listening on process port `3000`. 
On your AWS EC2 Console, navigate to your instance's **Security Group** and add a new **Inbound Rule**:
- **Type:** Custom TCP
- **Port Range:** `3000`
- **Source:** `0.0.0.0/0` (Anywhere IPv4)

You can now visit your beautiful live telemetry page:
`http://<your-ec2-public-ip>:3000`
