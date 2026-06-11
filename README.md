# Shift Automation - Employee Scheduling System

A modern, browser-based employee shift scheduling web application with an advanced automation system for workforce management.

## Features

### 🎯 Core Features
- **20 Employee Management**: Manage a workforce of 20 employees with full CRUD operations
- **24/7 Operations**: Support for 3 shifts per day (Shift A, B, C)
- **Automatic Scheduling**: Intelligent algorithm that generates optimal schedules
- **Fair Distribution**: Ensures fair shift, weekend, and workload distribution
- **Conflict Detection**: Prevents scheduling conflicts and understaffing

### 📊 Schedule Management
- **Monthly Schedules**: Generate complete monthly shift schedules
- **2 Consecutive Days Off**: Every employee gets exactly 2 consecutive weekly off days
- **Minimum Staffing**: Minimum 4 employees per shift (more allowed if needed)
- **Week-wise Display**: Schedule organized by week (Week 1-5)

### 💼 Workforce Features
- **Employee Management**: Add, edit, delete, and manage employees
- **Shift Balancing**: Automatic load balancing across all shifts
- **Weekend Distribution**: Fair distribution of weekend and weekday shifts
- **Off Day Management**: Balanced distribution of off days

### 📱 User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern Dashboard**: Professional SaaS-like interface
- **Sidebar Navigation**: Easy navigation between sections
- **Calendar View**: Visual calendar representation of schedules
- **Table View**: Detailed table view with all shift information
- **Color-Coded Shifts**: Visual differentiation of shifts (Red, Teal, Blue)

### 📤 Export Features
- **PDF Export**: Export schedules to PDF format
- **Excel Export**: Export schedules to Excel format with multiple sheets
- **Employee Statistics**: Shift counts and off-day summaries

## Project Structure

```
shift-automation/
├── client/                 # React Frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── styles/        # CSS stylesheets
│   │   └── App.js         # Main app component
│   └── package.json
├── server/                # Express Backend
│   ├── models/            # Data models
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   ├── server.js          # Main server file
│   └── package.json
└── README.md
```

## Tech Stack

### Frontend
- **React 18**: UI library
- **Axios**: HTTP client
- **Lucide React**: Icon library
- **JSPDF & XLSX**: Export functionality

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **CORS**: Cross-origin resource sharing
- **PDFKit**: PDF generation
- **XLSX**: Excel file generation

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Setup Instructions

1. **Clone or extract the project**
   ```bash
   cd shift-automation
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```
   OR install separately:
   ```bash
   # Install root dependencies
   npm install
   
   # Install server dependencies
   cd server && npm install
   
   # Install client dependencies
   cd ../client && npm install
   ```

3. **Configure environment variables**
   - Server: `server/.env` (already configured)
   - Client: `client/.env` (already configured)

## Running the Application

### Option 1: Run Both Client and Server
```bash
npm start
```
This will start both the backend server (port 5000) and frontend (port 3000) concurrently.

### Option 2: Run Separately

**Terminal 1 - Backend Server:**
```bash
npm run server
# or
cd server && npm start
```

**Terminal 2 - Frontend Client:**
```bash
npm run client
# or
cd client && npm start
```

The application will open automatically at `http://localhost:3000`

## API Endpoints

### Schedule Endpoints
- `POST /api/schedule/generate` - Generate a new schedule
- `GET /api/schedule` - Get current schedule
- `GET /api/schedule/week/:week` - Get specific week schedule
- `GET /api/schedule/employee/:employeeId` - Get employee's schedule
- `GET /api/schedule/export/pdf` - Export to PDF
- `GET /api/schedule/export/excel` - Export to Excel

### Employee Endpoints
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get specific employee
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## How to Use

1. **Generate Schedule**
   - Select month and year
   - Click "Generate Schedule" button
   - Algorithm automatically creates optimal schedule

2. **View Schedule**
   - Toggle between Calendar and Table views
   - Navigate through weeks using week selector
   - View employees assigned to each shift

3. **Manage Employees**
   - Click "Employees" tab
   - Add new employees with "Add Employee" button
   - Edit or delete existing employees
   - Search employees by name or position

4. **Export Schedule**
   - Click "Export PDF" to download as PDF
   - Click "Export Excel" to download as Excel file
   - Files are automatically generated with current month/year

## Scheduling Algorithm

The scheduling system uses an advanced intelligent algorithm that:

1. **Assigns Off Days Intelligently**: Allocates exactly 2 consecutive days off per employee for the ENTIRE month
   - Uses "crowd score" calculation to prevent clustering
   - Ensures no employees share identical off days
   - Distributes off days evenly across the month
   - Maximum 8 employees can be off per day (maintains minimum 4 per shift)
   - Weighted random selection for fair distribution

2. **Distributes Shifts**: Uses optimized round-robin assignment with load balancing
   - Minimum 4 employees per shift maintained at ALL times
   - No duplicate shift assignments per day
   - Fair rotation through all three shifts (A, B, C)
   - Skips employees who are off on that day
   - Balances workload across entire month

3. **Prevents Conflicts**: Validates schedule before deployment
   - Checks for understaffing issues
   - Verifies no employee works on their off days
   - Ensures continuous 24/7 coverage for all shifts
   - Prevents scheduling conflicts automatically

4. **Ensures Fair Distribution**: 
   - Calculates: 20 employees × 2 off days = 40 total off-days
   - Spread across ~30 days = ~1.33 employees off per day
   - No employee overwork
   - Balanced workload and rest distribution
   - Provides statistics on shift distribution
   - Reports any staffing concerns

### Mathematical Guarantee
- **Staffing Capacity**: 20 employees ÷ 3 shifts = 6.67 per shift needed for coverage
- **Minimum Allocation**: 4 employees per shift guaranteed
- **Maximum Off-days**: 8 employees can be off simultaneously (leaves 12 working, or 4 per shift)
- **Monthly Coverage**: Continuous operations without service degradation

## Sample Data

The application comes with 20 pre-configured employees:
- John Smith (Manager)
- Sarah Johnson (Supervisor)
- 18 Staff members

You can add, edit, or delete employees as needed.

## Responsive Design

The application is fully responsive and includes media queries for:
- Desktop screens (1024px+)
- Tablet screens (768px - 1023px)
- Mobile screens (<768px)

## Color Scheme

- **Shift A**: Red (#FF6B6B)
- **Shift B**: Teal (#4ECDC4)
- **Shift C**: Blue (#45B7D1)
- **Off Days**: Yellow/Orange (#F59E0B)
- **Primary Color**: Blue (#2563EB)

## Features Breakdown

### Automation Features
- ✅ Auto schedule generation
- ✅ Regenerate schedule button
- ✅ Employee management
- ✅ Shift balancing
- ✅ Conflict detection
- ✅ Workload distribution

### Display Features
- ✅ Employee name display
- ✅ Assigned shift display
- ✅ Day offs tracking
- ✅ Date display
- ✅ Week-wise organization
- ✅ Calendar layout
- ✅ Table layout
- ✅ Color-coded shifts

### Filter & Search
- ✅ Filter by week
- ✅ Filter by month/year
- ✅ Search employees
- ✅ View by calendar/table

### Export Features
- ✅ PDF export with formatted tables
- ✅ Excel export with multiple sheets
- ✅ Summary statistics
- ✅ Detailed schedules

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:
1. Change the PORT in `server/.env` to another port (e.g., 5001)
2. Update REACT_APP_API_URL in `client/.env` to match

### CORS Issues
The CORS is already configured in the server to allow requests from localhost:3000

### Module Not Found Errors
```bash
# Clear and reinstall dependencies
rm -rf node_modules
npm install
cd server && npm install
cd ../client && npm install
```

## Performance Notes

- The scheduling algorithm generates schedules for up to 365 days efficiently
- Large exports (PDF/Excel) are processed server-side
- UI updates are optimized with React hooks
- Responsive design uses CSS media queries for performance

## Security Notes

This is a demonstration application. For production use:
- Add authentication and authorization
- Validate all inputs on backend
- Implement rate limiting
- Use HTTPS/SSL
- Add database persistence
- Implement proper error handling

## Future Enhancements

- Database integration (MongoDB, PostgreSQL)
- User authentication and roles
- Employee availability/preferences
- Shift swap requests
- Vacation management
- Multi-month planning
- Advanced filtering and reporting
- SMS/Email notifications
- Mobile app
- Real-time updates with WebSockets

## License

This project is provided as-is for educational and commercial use.

## Support

For issues or questions, please check the component files for detailed comments and documentation.

---

**Created with ❤️ - Employee Shift Automation System v1.0**
