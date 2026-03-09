# Server Startup Instructions

## If you're getting "Cannot GET /" errors:

### Step 1: Check if server is running
Open a terminal/command prompt and check:
```bash
# Windows PowerShell
Get-Process -Name node -ErrorAction SilentlyContinue

# Or check if port 3000 is in use
netstat -ano | findstr :3000
```

### Step 2: Stop any existing server
If a server is running, stop it:
- Press `Ctrl+C` in the terminal where server is running
- Or kill the process: `taskkill /F /IM node.exe`

### Step 3: Start the server
```bash
npm start
```

### Step 4: Check for errors
Look for these messages in the console:
- ✅ "Connected to SQLite database"
- ✅ "Server running on http://localhost:3000"
- ❌ Any error messages (database errors, module not found, etc.)

### Step 5: Verify server is running
Open browser and go to: `http://localhost:3000`

## Common Issues:

### Issue 1: Port already in use
**Error**: `EADDRINUSE: address already in use :::3000`
**Solution**: 
- Change PORT in `.env` to 3001
- Or stop the process using port 3000

### Issue 2: Database error
**Error**: Database connection errors
**Solution**:
- Delete `data.db` file
- Restart server (it will recreate the database)

### Issue 3: Module not found
**Error**: `Cannot find module 'xxx'`
**Solution**:
```bash
npm install
```

### Issue 4: Server crashes on startup
**Check**: Look at the error message in console
**Common causes**:
- Missing `.env` file
- Syntax error in `server.js`
- Missing dependencies

## Quick Test:
Run this to see if server can start:
```bash
node server.js
```

If you see "Server running on http://localhost:3000", the server is working.
Then open `http://localhost:3000` in your browser.

