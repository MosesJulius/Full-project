import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable.js';
import { payrollService } from '../services/api.js';

const Payroll = () => {
  const [selectedPeriod, setSelectedPeriod] = useState(null);
  const [payrollPeriods, setPayrollPeriods] = useState({ data: [] });
  const [payrollData, setPayrollData] = useState({ data: { records: [] } });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPayrollPeriods();
  }, []);

  const fetchPayrollPeriods = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await payrollService.getAllPeriods();
      setPayrollPeriods({ data: res.data });
    } catch (err) {
      console.error('Error fetching payroll periods', err);
      setError('Failed to load payroll periods');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPayrollData = async (periodId) => {
    try {
      const res = await payrollService.getPeriod(periodId);
      setPayrollData({ data: res.data });
    } catch (err) {
      console.error('Error fetching payroll data', err);
      setError('Failed to load payroll data');
    }
  };

  const handleProcessPayroll = async () => {
    if (!selectedPeriod) {
      setError('Please select a payroll period');
      return;
    }
    try {
      await payrollService.process(selectedPeriod);
      await fetchPayrollPeriods();
    } catch (err) {
      console.error('Error processing payroll', err);
      setError('Failed to process payroll');
    }
  };

  const handleApprovePayroll = async () => {
    if (!selectedPeriod) {
      setError('Please select a payroll period');
      return;
    }
    try {
      await payrollService.approve(selectedPeriod);
      await fetchPayrollPeriods();
    } catch (err) {
      console.error('Error approving payroll', err);
      setError('Failed to approve payroll');
    }
  };

  const columns = [
    { key: 'employeeName', header: 'Employee' },
    { key: 'employeeNumber', header: 'Employee #' },
    { 
      key: 'basicSalary', 
      header: 'Basic Salary',
      render: (record) => `$${record.basicSalary?.toFixed(2)}`
    },
    { 
      key: 'grossSalary', 
      header: 'Gross Salary',
      render: (record) => `$${record.grossSalary?.toFixed(2)}`
    },
    { 
      key: 'netSalary', 
      header: 'Net Salary',
      render: (record) => `$${record.netSalary?.toFixed(2)}`
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (record) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          record.status === 'paid' 
            ? 'bg-green-100 text-green-800'
            : record.status === 'approved'
            ? 'bg-blue-100 text-blue-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {record.status}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Payroll</h1>
        <p className="mt-1 text-sm text-gray-600">
          Process and manage employee payroll
        </p>
      </div>

      {/* Period Selection */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center space-x-4">
          <select
            className="border border-gray-300 rounded-md px-3 py-2"
            value={selectedPeriod || ''}
            onChange={(e) => {
              const pid = e.target.value;
              setSelectedPeriod(pid);
              if (pid) fetchPayrollData(pid);
            }}
          >
            <option value="">Select Payroll Period</option>
            {payrollPeriods?.data?.map((period) => (
              <option key={period.id} value={period.id}>
                {period.periodName} ({new Date(period.startDate).toLocaleDateString()} - {new Date(period.endDate).toLocaleDateString()})
              </option>
            ))}
          </select>

          {selectedPeriod && (
            <div className="flex space-x-2">
              <button
                onClick={handleProcessPayroll}
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Process Payroll
              </button>
              <button
                onClick={handleApprovePayroll}
                className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700"
              >
                Approve & Pay
              </button>
            </div>
          )}
        </div>
      </div>

      {selectedPeriod && payrollData?.data && (
        <DataTable
          columns={columns}
          data={payrollData.data.records || []}
          isLoading={payrollLoading}
          actions={false}
        />
      )}
    </div>
  );
}
export default Payroll;