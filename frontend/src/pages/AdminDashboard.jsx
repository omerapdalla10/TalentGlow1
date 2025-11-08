import React, { useState, useEffect } from 'react';
import { Shield, Users, FileText, Menu, X, AlertTriangle, Eye, CheckCircle, XCircle, Download, FileCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const mockVerifications = [
  { id: '1', userId: 'user_001', userName: 'John Smith', documentType: 'Driver License', submissionDate: '2024-07-07', status: 'pending', documentUrl: 'https://via.placeholder.com/600x400/e3f2fd/1976d2?text=Driver+License', isDuplicate: false },
  { id: '2', userId: 'user_002', userName: 'Jane Doe', documentType: 'Proof of Address', submissionDate: '2024-07-06', status: 'pending', documentUrl: 'https://via.placeholder.com/600x400/fff3e0/f57c00?text=Proof+of+Address', isDuplicate: true },
  { id: '3', userId: 'user_003', userName: 'Mike Johnson', documentType: 'Passport', submissionDate: '2024-07-05', status: 'pending', documentUrl: 'https://via.placeholder.com/600x400/f3e5f5/7b1fa2?text=Passport', isDuplicate: false }
];
const payoutReports = [
    { id: 'PO-001', amount: 1250.00, date: '2024-07-07', status: 'completed', userId: 'user_001' },
    { id: 'PO-002', amount: 890.50, date: '2024-07-06', status: 'pending', userId: 'user_002' },
    { id: 'PO-003', amount: 2100.00, date: '2024-07-05', status: 'completed', userId: 'user_003' },
    { id: 'PO-004', amount: 567.25, date: '2024-07-04', status: 'failed', userId: 'user_004' }
  ];
const verificationStats = [
    { period: 'January 2024', approved: 45, rejected: 8, pending: 12 },
    { period: 'February 2024', approved: 52, rejected: 6, pending: 9 },
    { period: 'March 2024', approved: 61, rejected: 11, pending: 15 },
    { period: 'April 2024', approved: 38, rejected: 4, pending: 7 }
  ];

const Sidebar = ({ sidebarOpen, setSidebarOpen, activeSection, setActiveSection }) => (
  <div className={`bg-CustomBlue text-CustomGreen h-screen fixed left-0 top-0 z-40 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'} lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
    <div className="p-4 border-b border-CustomGreen">
        <div className="flex items-center justify-between">
        <h1 className={`font-bold text-xl ${sidebarOpen ? 'block' : 'hidden lg:hidden'}`}>Admin Panel</h1>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-CustomGreen hover:text-CustomBlue transition-colors">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav className="mt-8">
        {[
          { id: 'verifications', label: 'Verifications', icon: Shield },
          { id: 'users', label: 'Users', icon: Users },
          { id: 'reports', label: 'Reports', icon: FileText }
        ].map(({ id, label, icon: Icon }) => (
        <button key={id} onClick={() => setActiveSection(id)} className={`w-full flex items-center px-4 py-3 text-left transition-colors ${activeSection === id ? 'bg-CustomGreen text-CustomBlue border-r-2 border-CustomGreen' : 'hover:bg-CustomGreen hover:text-CustomBlue'}`}>
            <Icon size={20} className="mr-3" />
          <span className={sidebarOpen ? 'block' : 'hidden lg:hidden'}>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );

const VerificationsSection = ({ verifications, setSelectedDocument }) => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-CustomBlue">Document Verifications</h2>
      <span className="text-sm text-CustomBlue">{verifications.length} pending reviews</span>
      </div>
      <div className="grid gap-4">
      {verifications.map(doc => (
        <div key={doc.id} className={`bg-white border rounded-lg p-6 transition-all hover:shadow-md ${doc.isDuplicate ? 'border-fraud-alert bg-fraud-alert-bg' : 'border-CustomBlue'}`}>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                <h3 className="font-semibold text-CustomBlue">{doc.userName}</h3>
                {doc.isDuplicate && <div className="flex items-center space-x-1 bg-fraud-alert text-white px-2 py-1 rounded-full text-xs"><AlertTriangle size={12} /><span>Fraud Alert</span></div>}
                    </div>
              <div className="mt-2 space-y-1 text-sm text-CustomBlue">
                  <p><strong>Document:</strong> {doc.documentType}</p>
                  <p><strong>User ID:</strong> {doc.userId}</p>
                  <p><strong>Submitted:</strong> {doc.submissionDate}</p>
                </div>
              </div>
            <button onClick={() => setSelectedDocument(doc)} className="bg-CustomGreen hover:bg-green-400 text-CustomBlue px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"><Eye size={16} /><span>Review</span></button>
            </div>
          </div>
        ))}
      {verifications.length === 0 && <div className="text-center py-12 text-CustomBlue"><FileCheck size={48} className="mx-auto mb-4 opacity-50" /><p>No pending verifications</p></div>}
      </div>
    </div>
  );

  const UsersSection = ({ users = [], loading = false }) => (
    <div className="space-y-6">
    <h2 className="text-2xl font-bold text-CustomBlue">User Management</h2>
    <div className="bg-white border border-CustomBlue rounded-lg p-6">
      {loading ? (
        <p className="text-CustomBlue">Loading users...</p>
      ) : users.length === 0 ? (
        <p className="text-CustomBlue">No users found.</p>
      ) : (
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left py-2 px-4">Name</th>
              <th className="text-left py-2 px-4">Email</th>
              <th className="text-left py-2 px-4">Role</th>
              <th className="text-left py-2 px-4">Created At</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td className="py-2 px-4">{user.name}</td>
                <td className="py-2 px-4">{user.email}</td>
                <td className="py-2 px-4">{user.role}</td>
                <td className="py-2 px-4">{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
    </div>
  );

const ReportsSection = ({ exportToCSV }) => (
    <div className="space-y-6">
    <h2 className="text-2xl font-bold text-CustomBlue">Reports & Analytics</h2>
    <div className="bg-white border border-CustomBlue rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-CustomBlue">Payouts Report</h3>
        <button onClick={() => exportToCSV(payoutReports, 'payouts-report')} className="bg-CustomGreen hover:bg-green-400 text-CustomBlue px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"><Download size={16} /><span>Export CSV</span></button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
            <tr className="border-b border-CustomBlue">
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Payout ID</th>
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Amount</th>
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Date</th>
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Status</th>
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">User ID</th>
              </tr>
            </thead>
            <tbody>
            {payoutReports.map(payout => (
              <tr key={payout.id} className="border-b border-CustomBlue hover:bg-CustomGreen/10">
                <td className="py-3 px-4 text-CustomBlue">{payout.id}</td>
                <td className="py-3 px-4 text-CustomBlue">${payout.amount.toFixed(2)}</td>
                <td className="py-3 px-4 text-CustomBlue">{payout.date}</td>
                <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${payout.status === 'completed' ? 'bg-CustomGreen text-CustomBlue' : payout.status === 'pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-red-200 text-red-800'}`}>{payout.status}</span></td>
                <td className="py-3 px-4 text-CustomBlue">{payout.userId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    <div className="bg-white border border-CustomBlue rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-CustomBlue">Verification Statistics</h3>
        <button onClick={() => exportToCSV(verificationStats, 'verification-stats')} className="bg-CustomGreen hover:bg-green-400 text-CustomBlue px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"><Download size={16} /><span>Export CSV</span></button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
            <tr className="border-b border-CustomBlue">
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Period</th>
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Approved</th>
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Rejected</th>
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Pending</th>
              <th className="text-left py-3 px-4 font-medium text-CustomBlue">Total</th>
              </tr>
            </thead>
            <tbody>
            {verificationStats.map(stat => (
              <tr key={stat.period} className="border-b border-CustomBlue hover:bg-CustomGreen/10">
                <td className="py-3 px-4 text-CustomBlue">{stat.period}</td>
                <td className="py-3 px-4 text-CustomGreen font-medium">{stat.approved}</td>
                <td className="py-3 px-4 text-red-600 font-medium">{stat.rejected}</td>
                <td className="py-3 px-4 text-yellow-600 font-medium">{stat.pending}</td>
                <td className="py-3 px-4 text-CustomBlue font-medium">{stat.approved + stat.rejected + stat.pending}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

const DocumentModal = ({ selectedDocument, setSelectedDocument, reviewComment, setReviewComment, handleDocumentAction }) => selectedDocument && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <div className="p-6 border-b border-CustomBlue">
            <div className="flex items-center justify-between">
              <div>
            <h2 className="text-xl font-bold text-CustomBlue">Document Review</h2>
            <p className="text-CustomBlue">{selectedDocument.documentType} - {selectedDocument.userName}</p>
          </div>
          <button onClick={() => setSelectedDocument(null)} className="p-2 rounded-lg hover:bg-CustomGreen hover:text-CustomBlue transition-colors"><X size={20} /></button>
              </div>
            </div>
      <div className="p-6 space-y-6">   
        <div className="text-center"><img src={selectedDocument.documentUrl} alt={selectedDocument.documentType} className="max-w-full h-auto rounded-lg border border-CustomBlue mx-auto" /></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-CustomGreen/10 rounded-lg p-4">
          <div><label className="text-sm font-medium text-CustomBlue">User Name</label><p className="text-CustomBlue">{selectedDocument.userName}</p></div>
          <div><label className="text-sm font-medium text-CustomBlue">User ID</label><p className="text-CustomBlue">{selectedDocument.userId}</p></div>
          <div><label className="text-sm font-medium text-CustomBlue">Document Type</label><p className="text-CustomBlue">{selectedDocument.documentType}</p></div>
          <div><label className="text-sm font-medium text-CustomBlue">Submission Date</label><p className="text-CustomBlue">{selectedDocument.submissionDate}</p></div>
                </div>
        {selectedDocument.isDuplicate && <div className="bg-red-100 border border-red-400 rounded-lg p-4"><div className="flex items-center space-x-2 text-red-600"><AlertTriangle size={20} /><span className="font-medium">Fraud Alert</span></div><p className="text-sm text-red-600 mt-1">This document may be a duplicate of a previously submitted document.</p></div>}
        <div><label className="block text-sm font-medium text-CustomBlue mb-2">Review Comments (Optional)</label><textarea value={reviewComment} onChange={e => setReviewComment(e.target.value)} placeholder="Add any comments about this review..." className="w-full p-3 border border-CustomBlue rounded-lg bg-white text-CustomBlue resize-none" rows={3} /></div>
            <div className="flex space-x-4">
          <button onClick={() => handleDocumentAction('approve')} className="flex-1 bg-CustomGreen hover:bg-green-400 text-CustomBlue py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors"><CheckCircle size={20} /><span>Approve</span></button>
          <button onClick={() => handleDocumentAction('reject')} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors"><XCircle size={20} /><span>Reject</span></button>
            </div>
          </div>
        </div>
      </div>
    );

const AdminDashboard = () => {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState('verifications');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [reviewComment, setReviewComment] = useState('');
  const [verifications, setVerifications] = useState(mockVerifications);
  // Users state
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Fetch users when activeSection is 'users'
  useEffect(() => {
    if (activeSection === 'users') {
      setLoadingUsers(true);
      fetch('http://localhost:3000/api/v1/users?limit=20&page=1')
        .then(res => res.json())
        .then(data => {
          console.log('API users response:', data); // <-- Ku dar tan
          setUsers(data.data?.users || []);
          setLoadingUsers(false);
        })
        .catch((err) => {
          console.error('API error:', err);
          setLoadingUsers(false);
        });
    }
  }, [activeSection]);

  const handleDocumentAction = action => {
    if (!selectedDocument) return;
    setVerifications(verifications.filter(doc => doc.id !== selectedDocument.id));
    toast({ title: `Document ${action}d`, description: `${selectedDocument.documentType} for ${selectedDocument.userName} has been ${action}d.`, variant: action === 'approve' ? 'default' : 'destructive' });
    setSelectedDocument(null);
    setReviewComment('');
  };

  const exportToCSV = (data, filename) => {
    if (!data.length) return;
    const headers = Object.keys(data[0]).join(',');
    const csvContent = [headers, ...data.map(row => Object.values(row).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
    toast({ title: 'Export Successful', description: `${filename} has been downloaded.` });
  };

  return (
    <div className="min-h-screen bg-white flex">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activeSection={activeSection} setActiveSection={setActiveSection} />
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-0' : 'lg:ml-0'}`}>
        <div className="p-6">
          {activeSection === 'verifications' && <VerificationsSection verifications={verifications} setSelectedDocument={setSelectedDocument} />}
          {activeSection === 'users' && <UsersSection users={users} loading={loadingUsers} />}
          {activeSection === 'reports' && <ReportsSection exportToCSV={exportToCSV} />}
        </div>
      </div>
      <DocumentModal selectedDocument={selectedDocument} setSelectedDocument={setSelectedDocument} reviewComment={reviewComment} setReviewComment={setReviewComment} handleDocumentAction={handleDocumentAction} />
    </div>
  );
};

export default AdminDashboard;