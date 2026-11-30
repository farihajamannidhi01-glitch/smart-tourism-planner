import React, { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../../api/axios';

const AdminReports = () => {
    const [downloading, setDownloading] = useState(false);

    const handleDownloadReport = async (type) => {
        setDownloading(true);
        toast.info(`Generating ${type} report...`);
        
        try {
            // Mock API call for downloading report
            // In reality, this would be window.open(apiURL + '/export?type=' + type)
            await new Promise(r => setTimeout(r, 2000));
            toast.success(`${type} report downloaded successfully as CSV!`);
        } catch (err) {
            toast.error('Failed to generate report');
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="card-glass p-6 mt-8">
            <h3 className="text-lg font-bold mb-6 text-teal">Data Export & Reports</h3>
            <p className="text-muted text-sm mb-6">Download system data for accounting and offline analysis.</p>

            <div className="grid grid-3 gap-4">
                <div className="p-4 border border-navy-3 rounded text-center bg-navy-2/30">
                    <h4 className="font-semibold mb-2">Bookings Report</h4>
                    <p className="text-xs text-muted mb-4">All successful and pending bookings</p>
                    <button 
                        className="btn btn-teal btn-sm w-full"
                        onClick={() => handleDownloadReport('bookings')}
                        disabled={downloading}
                    >
                        ⬇️ Download CSV
                    </button>
                </div>
                
                <div className="p-4 border border-navy-3 rounded text-center bg-navy-2/30">
                    <h4 className="font-semibold mb-2">Financial Report</h4>
                    <p className="text-xs text-muted mb-4">Revenue breakdown by month</p>
                    <button 
                        className="btn btn-gold btn-sm w-full"
                        onClick={() => handleDownloadReport('financial')}
                        disabled={downloading}
                    >
                        ⬇️ Download CSV
                    </button>
                </div>

                <div className="p-4 border border-navy-3 rounded text-center bg-navy-2/30">
                    <h4 className="font-semibold mb-2">User List</h4>
                    <p className="text-xs text-muted mb-4">Registered tourists and activity</p>
                    <button 
                        className="btn btn-outline btn-sm w-full"
                        onClick={() => handleDownloadReport('users')}
                        disabled={downloading}
                    >
                        ⬇️ Download CSV
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminReports;
