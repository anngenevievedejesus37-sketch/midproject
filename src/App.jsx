import React, { useState, useMemo } from 'react';

const initialStudents = [
  { id: 1, name: 'Ann Genevieve De Jesus' },
  { id: 2, name: 'Mark Nathaniel Eugenio' },
  { id: 3, name: 'Jhon lyod Pedraza' },
  { id: 4, name: 'Xyvy Andea Torreliza' },
  { id: 5, name: 'Rogelio Samillano' },
  { id: 6, name: 'John Edward Ucol' },
];


function App() {
  
  // Date Selector state (defaults to today)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Attendance Records state. This stores attendance per student per date.
  // Format: { 'YYYY-MM-DD': { studentId: 'Present' | 'Absent' | null } }
  const [attendanceRecords, setAttendanceRecords] = useState({});

  // Filter records state
  const [filter, setFilter] = useState('all'); // 'all', 'present', 'absent'

  // DERIVED DATA & COMPUTATIONS ---

  // Get current day's data from main record state.
  const currentDayAttendance = useMemo(() => {
    return attendanceRecords[selectedDate] || {};
  }, [attendanceRecords, selectedDate]);

  // Combine student list with their current status for rendering.
  const processedStudentList = useMemo(() => {
    return initialStudents.map((student) => ({
      ...student,
      status: currentDayAttendance[student.id] || null, // null means not marked
    }));
  }, [currentDayAttendance]);

  // Filter Records Logic
  const filteredStudents = useMemo(() => {
    if (filter === 'all') return processedStudentList;
    return processedStudentList.filter((student) => student.status === filter);
  }, [processedStudentList, filter]);

  // Attendance Summary Calculation
  const attendanceSummary = useMemo(() => {
    const presentCount = processedStudentList.filter((s) => s.status === 'present').length;
    const absentCount = processedStudentList.filter((s) => s.status === 'absent').length;
    return { presentCount, absentCount };
  }, [processedStudentList]);

  // EVENTS (as specified in image) 

  // Event: select date
  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  // Event: filter attendance records
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  // Logic to save attendance to the main state object.
  // This handles events: mark student present, mark student absent
  const markAttendance = (studentId, status) => {
    setAttendanceRecords((prevRecords) => {
      // Create a deep copy to avoid direct mutation
      const updatedDateData = { ...prevRecords[selectedDate] };
      updatedDateData[studentId] = status;

      return {
        ...prevRecords,
        [selectedDate]: updatedDateData,
      };
    });
  };

  // --- UI RENDER (HTML Structure) ---
  return (
    <div className="attendance-monitor-container">
      {/* Header based on image title */}
      <h1>Student Attendance Monitoring Interface</h1>

      {/* Control Panel Section */}
      <div className="control-panel panel-box">
        {/* Requirement: Date selector / Event: select date */}
        <div className="control-group">
          <label htmlFor="date-picker">Date:</label>
          <input
            type="date"
            id="date-picker"
            value={selectedDate}
            onChange={handleDateChange}
          />
        </div>

        {/* Requirement: Filter records / Event: filter attendance records */}
        <div className="control-group filter-controls">
          <label>Filter:</label>
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => handleFilterChange('all')}
          >
            All
          </button>
          <button
            className={filter === 'present' ? 'active' : ''}
            onClick={() => handleFilterChange('present')}
          >
            Present
          </button>
          <button
            className={filter === 'absent' ? 'active' : ''}
            onClick={() => handleFilterChange('absent')}
          >
            Absent
          </button>
        </div>
      </div>

      {/* Main Student List Table */}
      <div className="table-container panel-box">
        <h2>Student List </h2>
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Status</th>
              {/* Requirement: mark present/absent / Events: mark... present/absent */}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                {/* Visual feedback for status */}
                <td className={`status-cell ${student.status || 'not-marked'}`}>
                  {student.status ? student.status.charAt(0).toUpperCase() + student.status.slice(1) : 'Not Marked'}
                </td>
               {/* --- PAGKATAPOS PALITAN --- */}

<td className="action-buttons">
  <button
    className="btn-mark-present"
    onClick={() => markAttendance(student.id, 'present')}
  >
    Present       {/* <--- Nabago na */}
  </button>
  <button
    className="btn-mark-absent"
    onClick={() => markAttendance(student.id, 'absent')}
  >
    Absent        {/* <--- Nabago na */}
  </button>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Requirement: Attendance Summary / Event: view attendance summary */}
      <div className="attendance-summary panel-box">
        <h3>Attendance Summary for {selectedDate}</h3>
        <div className="summary-data">
          <div>Present: <strong>{attendanceSummary.presentCount}</strong></div>
          <div>Absent: <strong>{attendanceSummary.absentCount}</strong></div>
        </div>
      </div>
    </div>
  );
}

export default App;