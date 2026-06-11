const PDFDocument = require('pdfkit');
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

class ExportService {
  static exportToPDF(schedule, employees, month, year) {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({ margin: 30 });
        const filename = `shift_schedule_${month}_${year}.pdf`;
        const filepath = path.join(__dirname, '../../exports', filename);

        // Ensure exports directory exists
        const exportsDir = path.join(__dirname, '../../exports');
        if (!fs.existsSync(exportsDir)) {
          fs.mkdirSync(exportsDir, { recursive: true });
        }

        const stream = fs.createWriteStream(filepath);
        doc.pipe(stream);

        // Title
        doc.fontSize(20).font('Helvetica-Bold').text('Employee Shift Schedule', { align: 'center' });
        doc.fontSize(12).text(`Month: ${month}/${year}`, { align: 'center' });
        doc.moveDown();

        // Generate schedule table
        const daysInMonth = Object.keys(schedule).length;
        
        // Split into weeks
        for (let week = 1; week <= 5; week++) {
          const weekDays = Object.values(schedule).filter(s => s.week === week);
          if (weekDays.length === 0) continue;

          doc.fontSize(14).font('Helvetica-Bold').text(`Week ${week}`, { underline: true });
          doc.moveDown();

          // Create table for this week
          const tableTop = doc.y;
          const col1 = 50;
          const col2 = 130;
          const col3 = 210;
          const col4 = 290;
          const rowHeight = 15;

          // Headers
          doc.fontSize(10).font('Helvetica-Bold');
          doc.text('Date', col1, tableTop);
          doc.text('Shift A', col2, tableTop);
          doc.text('Shift B', col3, tableTop);
          doc.text('Shift C', col4, tableTop);

          // Draw header line
          doc.moveTo(col1, tableTop + rowHeight).lineTo(450, tableTop + rowHeight).stroke();

          let currentY = tableTop + rowHeight + 5;

          weekDays.forEach(day => {
            doc.fontSize(9).font('Helvetica');
            doc.text(day.date, col1, currentY);

            const shiftANames = day.shifts.A.map(e => e.employeeName.split(' ')[0]).join(', ');
            const shiftBNames = day.shifts.B.map(e => e.employeeName.split(' ')[0]).join(', ');
            const shiftCNames = day.shifts.C.map(e => e.employeeName.split(' ')[0]).join(', ');

            doc.text(shiftANames || '-', col2, currentY, { width: 70 });
            doc.text(shiftBNames || '-', col3, currentY, { width: 70 });
            doc.text(shiftCNames || '-', col4, currentY, { width: 70 });

            currentY += rowHeight;
          });

          doc.moveDown(2);
        }

        doc.end();
        stream.on('finish', () => {
          resolve({ filename, path: filepath });
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  static exportToExcel(schedule, employees, month, year) {
    return new Promise((resolve, reject) => {
      try {
        const workbook = XLSX.utils.book_new();
        
        // Create summary sheet
        const summarySheet = [];
        summarySheet.push(['Employee Shift Schedule']);
        summarySheet.push([`Month: ${month}/${year}`]);
        summarySheet.push([]);
        summarySheet.push(['Employee Name', 'Total Shifts A', 'Total Shifts B', 'Total Shifts C', 'Total Off Days']);

        const shiftCounts = {};
        const offDayCounts = {};

        employees.forEach(emp => {
          shiftCounts[emp.id] = { A: 0, B: 0, C: 0 };
          offDayCounts[emp.id] = 0;
        });

        Object.values(schedule).forEach(day => {
          day.shifts.A.forEach(emp => { shiftCounts[emp.employeeId].A++; });
          day.shifts.B.forEach(emp => { shiftCounts[emp.employeeId].B++; });
          day.shifts.C.forEach(emp => { shiftCounts[emp.employeeId].C++; });
          day.offDays.forEach(emp => { offDayCounts[emp.employeeId]++; });
        });

        employees.forEach(emp => {
          summarySheet.push([
            emp.name,
            shiftCounts[emp.id].A,
            shiftCounts[emp.id].B,
            shiftCounts[emp.id].C,
            offDayCounts[emp.id]
          ]);
        });

        const summaryWS = XLSX.utils.aoa_to_sheet(summarySheet);
        XLSX.utils.book_append_sheet(workbook, summaryWS, 'Summary');

        // Create detailed schedule sheet
        const scheduleData = [];
        scheduleData.push(['Date', 'Day', 'Week', 'Shift A', 'Shift B', 'Shift C', 'Off Days']);

        Object.values(schedule).forEach(day => {
          const shiftANames = day.shifts.A.map(e => e.employeeName).join('; ');
          const shiftBNames = day.shifts.B.map(e => e.employeeName).join('; ');
          const shiftCNames = day.shifts.C.map(e => e.employeeName).join('; ');
          const offDayNames = day.offDays.map(e => e.employeeName).join('; ');

          scheduleData.push([
            day.date,
            day.dayName,
            `Week ${day.week}`,
            shiftANames || '-',
            shiftBNames || '-',
            shiftCNames || '-',
            offDayNames || '-'
          ]);
        });

        const scheduleWS = XLSX.utils.aoa_to_sheet(scheduleData);
        XLSX.utils.book_append_sheet(workbook, scheduleWS, 'Schedule');

        const filename = `shift_schedule_${month}_${year}.xlsx`;
        const filepath = path.join(__dirname, '../../exports', filename);

        // Ensure exports directory exists
        const exportsDir = path.join(__dirname, '../../exports');
        if (!fs.existsSync(exportsDir)) {
          fs.mkdirSync(exportsDir, { recursive: true });
        }

        XLSX.writeFile(workbook, filepath);
        resolve({ filename, path: filepath });
      } catch (error) {
        reject(error);
      }
    });
  }
}

module.exports = ExportService;

module.exports = ExportService;
