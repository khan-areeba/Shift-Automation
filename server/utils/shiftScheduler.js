/**
 * Shift Scheduling Algorithm
 * Ensures:
 * - Fair distribution of shifts (A, B, C)
 * - Each employee gets exactly 2 CONSECUTIVE days off per MONTH (not weekly)
 * - Intelligent distribution to prevent clustering of off days
 * - Minimum 4 employees per shift maintained at all times
 * - No conflicts in coverage
 * - Balanced workload and 24/7 continuous operations
 */

const { v4: uuidv4 } = require('uuid');

class ShiftScheduler {
  constructor(employees, month, year) {
    this.employees = employees;
    this.month = month;
    this.year = year;
    this.shifts = ['A', 'B', 'C'];
    this.minEmployeesPerShift = 4;
    this.schedule = {};
    this.employeeShiftCounts = {};
    this.employeeOffDays = {};
    this.dailyOffCounts = {}; // Track how many employees are off each day
    
    // Initialize tracking
    this.employees.forEach(emp => {
      this.employeeShiftCounts[emp.id] = { A: 0, B: 0, C: 0 };
      this.employeeOffDays[emp.id] = [];
    });
  }

  getDaysInMonth() {
    return new Date(this.year, this.month, 0).getDate();
  }

  getWeekNumber(date) {
    const firstDay = new Date(this.year, this.month - 1, 1);
    const firstDayOfWeek = firstDay.getDay();
    const dayOfMonth = date.getDate();
    return Math.floor((dayOfMonth + firstDayOfWeek - 1) / 7) + 1;
  }

  getDayOfWeek(date) {
    return date.getDay(); // 0 = Sunday, 6 = Saturday
  }

  isWeekend(dayOfWeek) {
    return dayOfWeek === 0 || dayOfWeek === 6;
  }

  assignOffDaysIntelligently() {
    const daysInMonth = this.getDaysInMonth();
    
    // Reset tracking
    this.employees.forEach(emp => {
      this.employeeOffDays[emp.id] = [];
    });
    this.dailyOffCounts = {};
    for (let day = 1; day <= daysInMonth; day++) {
      this.dailyOffCounts[day] = 0;
    }

    /**
     * Requirement: Exactly 2 CONSECUTIVE days off in the entire month.
     * We distribute these starting days across the month to ensure continuous staffing.
     */
    const employees = [...this.employees];
    const totalEmployees = employees.length;
    
    // We want to spread the start day of the off-block evenly across the month
    // Max start day is daysInMonth - 1 (since it's a 2-day block)
    const maxStartDay = daysInMonth - 1;
    
    employees.forEach((emp, index) => {
      // Calculate a start day that spreads blocks across the month
      let startDay = Math.floor((index * maxStartDay) / totalEmployees) + 1;
      
      // Ensure we don't exceed maxStartDay
      if (startDay > maxStartDay) startDay = maxStartDay;

      const day1 = startDay;
      const day2 = startDay + 1;

      this.employeeOffDays[emp.id] = [day1, day2];
      this.dailyOffCounts[day1]++;
      this.dailyOffCounts[day2]++;
    });
  }

  generateSchedule() {
    this.assignOffDaysIntelligently();
    
    const daysInMonth = this.getDaysInMonth();

    // Initialize daily schedules
    for (let day = 1; day <= daysInMonth; day++) {
      this.schedule[day] = {
        A: [],
        B: [],
        C: []
      };
    }

    // Reset shift counts for balancing
    this.employees.forEach(emp => {
      this.employeeShiftCounts[emp.id] = { A: 0, B: 0, C: 0, total: 0 };
    });

    // Assign shifts day by day
    for (let day = 1; day <= daysInMonth; day++) {
      // Get employees who are NOT off today
      let availableEmployees = this.employees.filter(emp => 
        !this.employeeOffDays[emp.id].includes(day)
      );

      // We need to pick 4 for each shift (total 12)
      for (const shift of this.shifts) {
        // Sort available employees by who has done this specific shift the least
        // and who has worked the least total hours so far
        availableEmployees.sort((a, b) => {
          const countA = this.employeeShiftCounts[a.id][shift];
          const countB = this.employeeShiftCounts[b.id][shift];
          
          if (countA !== countB) return countA - countB;
          return this.employeeShiftCounts[a.id].total - this.employeeShiftCounts[b.id].total;
        });

        // Assign the top 4
        const assigned = availableEmployees.splice(0, this.minEmployeesPerShift);
        
        assigned.forEach(emp => {
          this.schedule[day][shift].push(emp.id);
          this.employeeShiftCounts[emp.id][shift]++;
          this.employeeShiftCounts[emp.id].total++;
        });

        if (assigned.length < this.minEmployeesPerShift) {
          console.error(`⚠️ Coverage Gap: Day ${day} Shift ${shift} only has ${assigned.length} staff!`);
        }
      }
    }

    return this.formatSchedule();
  }

  formatSchedule() {
    const daysInMonth = this.getDaysInMonth();
    const formattedSchedule = {};

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(this.year, this.month - 1, day);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      const dateStr = date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      });

      formattedSchedule[day] = {
        date: dateStr,
        dayName: dayName,
        dayOfWeek: date.getDay(),
        week: this.getWeekNumber(date),
        shifts: {
          A: this.schedule[day]['A'].map(empId => {
            const emp = this.employees.find(e => e.id === empId);
            return {
              employeeId: empId,
              employeeName: emp ? emp.name : 'Unknown'
            };
          }),
          B: this.schedule[day]['B'].map(empId => {
            const emp = this.employees.find(e => e.id === empId);
            return {
              employeeId: empId,
              employeeName: emp ? emp.name : 'Unknown'
            };
          }),
          C: this.schedule[day]['C'].map(empId => {
            const emp = this.employees.find(e => e.id === empId);
            return {
              employeeId: empId,
              employeeName: emp ? emp.name : 'Unknown'
            };
          })
        },
        offDays: this.employees
          .filter(emp => this.employeeOffDays[emp.id] && this.employeeOffDays[emp.id].includes(day))
          .map(emp => ({
            employeeId: emp.id,
            employeeName: emp.name
          }))
      };
    }

    return formattedSchedule;
  }

  getScheduleStats() {
    return {
      totalEmployees: this.employees.length,
      shiftsPerDay: this.shifts.length,
      minEmployeesPerShift: this.minEmployeesPerShift,
      employeeShiftCounts: this.employeeShiftCounts,
      employeeOffDays: this.employeeOffDays
    };
  }

  validateSchedule() {
    const daysInMonth = this.getDaysInMonth();
    const issues = [];

    for (let day = 1; day <= daysInMonth; day++) {
      for (let shift of this.shifts) {
        if (this.schedule[day][shift].length < this.minEmployeesPerShift) {
          issues.push({
            day,
            shift,
            assigned: this.schedule[day][shift].length,
            required: this.minEmployeesPerShift,
            message: `Day ${day} Shift ${shift} has insufficient staff`
          });
        }
      }
    }

    return {
      isValid: issues.length === 0,
      issues
    };
  }
}

module.exports = ShiftScheduler;
