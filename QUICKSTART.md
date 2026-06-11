# 🚀 Quick Start Guide

## Installation Complete! ✅

Your Shift Automation system is now fully set up and ready to use.

## Starting the Application

### Option 1: Start Both (Recommended)
```bash
npm start
```
This starts both the backend (port 5000) and frontend (port 3000) simultaneously.

### Option 2: Start Separately
In separate terminal windows:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## What You Get

✅ **20 Sample Employees** - Pre-loaded with diverse roles
✅ **Automated Scheduling Algorithm** - Generates optimal schedules automatically
✅ **3 Shifts Per Day** - Shift A (Red), Shift B (Teal), Shift C (Blue)
✅ **Fair Distribution** - Ensures equal workload across all employees
✅ **2 Consecutive Off Days** - Every employee gets exactly 2 consecutive days off per week
✅ **Minimum Staffing** - Guarantees minimum 4 employees per shift
✅ **Conflict Detection** - Prevents scheduling issues and overlaps
✅ **Week-wise Organization** - Schedule divided into logical weekly sections
✅ **Calendar & Table Views** - Multiple ways to visualize the schedule
✅ **Export Options** - Download as PDF or Excel
✅ **Employee Management** - Add, edit, delete employees
✅ **Responsive Design** - Works on desktop, tablet, and mobile

## Key Features

### Generate Schedule
1. Select month and year
2. Click "Generate Schedule"
3. Algorithm creates optimal schedule in seconds

### View Schedule
- Toggle between Calendar and Table views
- Navigate through weeks
- See all shifts color-coded by type
- View employees assigned to each shift and off days

### Manage Employees
- Add new employees
- Edit existing employees
- Delete employees
- Search by name or position

### Export
- Download schedule as PDF
- Download schedule as Excel file
- Includes summary statistics

## File Structure

```
shift-automation/
├── client/              # React frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── .env
├── server/              # Express backend
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env
├── README.md
└── QUICKSTART.md
```

## API Endpoints

### Schedule Management
- `POST /api/schedule/generate` - Generate new schedule
- `GET /api/schedule` - Get current schedule
- `GET /api/schedule/week/:week` - Get specific week
- `GET /api/schedule/employee/:employeeId` - Get employee schedule
- `GET /api/schedule/export/pdf` - Export to PDF
- `GET /api/schedule/export/excel` - Export to Excel

### Employee Management
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Add employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Remove employee

## Default Employees

The system comes with 20 pre-configured employees:

1. John Smith - Manager
2. Sarah Johnson - Supervisor
3-20. Staff members (various names)

You can add more or modify these through the Employees tab.

## Scheduling Algorithm Details

**Off Days Distribution:**
- 2 consecutive days off per week per employee
- Alternates between weekends and weekdays
- Fair distribution across all employees

**Shift Assignment:**
- Round-robin rotation
- Load balancing to prevent overwork
- Minimum 4 employees per shift maintained
- No conflicts or double assignments

**Conflict Prevention:**
- Validates schedule before deployment
- Reports any understaffing issues
- Ensures continuous coverage
- Provides distribution statistics

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Troubleshooting

**Port Already in Use:**
```bash
# Change server port
# Edit server/.env: PORT=5001
# Then update client/.env: REACT_APP_API_URL=http://localhost:5001/api
```

**Clear Cache & Reinstall:**
```bash
rm -rf node_modules
npm install
cd server && npm install
cd ../client && npm install
```

## Performance Tips

- Use Chrome for best performance
- Schedule generation takes 2-5 seconds
- PDF export is processed server-side
- Excel export includes detailed statistics

## Next Steps

1. ✅ Start the application
2. 📅 Generate a schedule for the current month
3. 👥 Review employee assignments
4. 📤 Export the schedule in desired format
5. 👤 Manage employees as needed

## Support

For detailed information, see README.md

---

**Happy Scheduling! 🎉**
