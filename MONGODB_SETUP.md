# MongoDB Setup Guide

## Option 1: Local MongoDB Installation (Windows)

### Step 1: Download & Install
1. Go to https://www.mongodb.com/try/download/community
2. Download MongoDB Community Server (latest version)
3. Run the installer (`mongodb-windows-x86_64-xxx.msi`)
4. During installation:
   - Choose "Complete" installation
   - **Check** "Install MongoDB as a Service"
   - **Check** "Run service as Network Service user"
   - Leave default data directory (`C:\Program Files\MongoDB\Server\7.0\data`)
   - Click "Install"

### Step 2: Verify Installation
```powershell
# Check if MongoDB service is running
Get-Service MongoDB

# Should show:
# Status: Running
# Name: MongoDB
```

If not running:
```powershell
Start-Service MongoDB
```

### Step 3: Configure Your Project
Your `server/.env` should already have:
```
MONGO_URI=mongodb://localhost:27017/smartlib
```

No changes needed! This connects to your local MongoDB.

### Step 4: Seed & Run
```powershell
npm --prefix server run seed
npm run dev
```

### Verify Connection
```powershell
Invoke-WebRequest http://localhost:5000/health | Select-Object -ExpandProperty Content
```
Should show: `{"status":"ok"}`

---

## Option 2: MongoDB Atlas (Cloud - Free)

### Step 1: Create Cluster
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (email/Google/GitHub)
3. Select "M0 Free" tier
4. Choose nearest region
5. Click "Create Deployment"
6. Wait ~3 minutes

### Step 2: Get Connection String
1. Click "Connect" button
2. Select "Drivers"
3. Copy Node.js connection string:
   ```
   mongodb+srv://user:password@cluster0.mongodb.net/smartlib
   ```

### Step 3: Whitelist Your IP
1. Go to "Network Access" in sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Confirm

### Step 4: Update Your Project
Edit `server/.env`:
```
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/smartlib
```

### Step 5: Seed & Run
```powershell
npm --prefix server run seed
npm run dev
```

---

## Troubleshooting

**Local MongoDB:**
- Service not running? `Start-Service MongoDB`
- Port 27017 blocked? Check firewall settings
- Installation failed? Try running installer as Administrator

**MongoDB Atlas:**
- Connection timeout? Check Network Access whitelist
- Auth failed? Verify username/password in connection string
- Can't connect? Try "Allow Access from Anywhere" in Network Access
