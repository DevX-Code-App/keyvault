# Troubleshooting Guide

## ✅ RESOLVED: react-dom Module Error

### Issue
```
Unable to resolve module react-dom from .../react-native-web/...
```

### Root Cause
- Multiple versions of `react-dom` were installed:
  - `react-dom@18.3.1` (correct - matches React 18.3.1)
  - `react-dom@19.0.0` (from zeego's radix-ui dependencies)
- Metro bundler couldn't resolve which version to use

### Resolution Applied ✅
1. **Pinned exact version** in `package.json`:
   ```json
   "react-dom": "18.3.1"  // Removed ^ to prevent upgrades
   ```

2. **Added resolutions** to force all nested dependencies:
   ```json
   "resolutions": {
     "react-dom": "18.3.1"
   }
   ```

3. **Reinstalled dependencies**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Cleared Metro cache**:
   ```bash
   rm -rf .expo node_modules/.cache
   ```

### Verification
```bash
npm ls react-dom
# All packages now use react-dom@18.3.1 (deduped)
```

### Status
**✅ FIXED** - All dependencies resolved to react-dom@18.3.1. The Expo dev server will automatically reload.

---

## Common Issues & Solutions

### If the bundler error persists:

**Hard reset Metro bundler**
```bash
cd /home/user/template-app
rm -rf .expo node_modules/.cache
# Dev server auto-reloads
```

**Verify react-dom version**
```bash
npm ls react-dom | grep -v deduped
# Should show only: react-dom@18.3.1
```

**Check for version 19**
```bash
npm ls react-dom | grep "19.0.0"
# Should return nothing (exit code 1)
```

---

## Database Issues

### Database not seeding
```bash
npm run db:push   # Push schema first
npm run db:seed   # Then seed data
npm run db:verify # Verify it worked
```

### Can't see data in app
```bash
npm run db:verify  # Check database contents
npm run db:studio  # Open GUI at http://localhost:4000
```

### SQLite file locked
```bash
# Close Outerbase Studio if running
# Then retry db:push or db:seed
```

---

## TypeScript Errors

### Check for type errors
```bash
npx tsc --noEmit
```

### Common fixes
- Restart TypeScript server in VS Code: `Cmd+Shift+P` → "Restart TS Server"
- Clear TypeScript cache: `rm -rf node_modules/.cache`

---

## Development Server

### Server won't start
- **Port 8081 in use**: This is normal - the dev server is already running
- **Don't run** `npx expo start` again
- Use the existing dev server

### App won't reload
1. **iOS Simulator**: Press `Cmd+R`
2. **Android**: Press `R` twice or `Cmd+M` → Reload
3. **Terminal**: Press `r` to reload
4. **Hard reload**: Press `Shift+R` in terminal

### Metro bundler errors
```bash
# Full reset
rm -rf .expo node_modules/.cache
# Server auto-reloads
```

---

## Verification Commands

### Check everything is working
```bash
# Database
npm run db:verify    # Should show 8 passwords, 3 codes, 3 WiFi

# TypeScript  
npx tsc --noEmit     # Should show no errors

# Dependencies
npm ls react-dom     # All should be 18.3.1 deduped
npm ls react         # Should be 18.3.1
```

### Expected database output
```
✅ Database file exists: local.db
✅ Users table: 1 records
✅ Passwords table: 8 records  
✅ Verification codes table: 3 records
✅ WiFi networks table: 3 records
✅ Settings table: 1 records
✅ All data structures valid
```

---

## System Requirements

Verify your environment:

```bash
node --version     # Should be v20.x
npm --version      # Should be 10.x
```

Check package.json versions:
- Expo SDK: `~52.0.37`
- React: `18.3.1`
- React Native: `0.76.7`
- React DOM: `18.3.1` (exact, no ^)

---

## Quick Fixes Checklist

When something breaks:

1. ✅ Clear Metro cache: `rm -rf .expo node_modules/.cache`
2. ✅ Check database: `npm run db:verify`
3. ✅ Check TypeScript: `npx tsc --noEmit`
4. ✅ Check dependencies: `npm ls react-dom`
5. ✅ Reload app: Press `r` in terminal

---

## Known Working Configuration

This configuration is **verified working**:

```json
{
  "react": "18.3.1",
  "react-dom": "18.3.1",
  "react-native": "0.76.7",
  "expo": "~52.0.37",
  "resolutions": {
    "react-dom": "18.3.1"
  }
}
```

**DO NOT** change these versions unless necessary!

---

## Getting Help

If issues persist after trying all solutions:

1. Check error message carefully
2. Search for error in Expo docs
3. Verify all steps in this guide
4. Check `package.json` for correct versions
5. Ensure `resolutions` field exists

**Last resort**: Full clean reinstall
```bash
rm -rf node_modules package-lock.json .expo
npm install
npm run db:push
npm run db:seed
```

---

## Status Summary

✅ **react-dom version conflict** - RESOLVED  
✅ **Database integration** - WORKING  
✅ **TypeScript** - NO ERRORS  
✅ **All screens** - MIGRATED TO DB  
✅ **Data persistence** - WORKING  

**App is ready to use!** 🎉
