// // In a parent component (e.g., JobDetailsPage.js)
// import React from 'react';
// import MatchedTlent from './MatchedTlent';

// function JobDetailsPage() {
//     // 💡 IMPORTANT: Replace 'null' or 'undefined' with an ACTUAL job ID string
//     const currentJobId = '60d5ec49f0f9b3001c876b55'; // Example: This should be your dynamic job ID

//     if (!currentJobId) {
//         // This message would appear if currentJobId is still null/undefined/empty
//         return <div className="text-center py-10">Fadlan dooro shaqo si aad u aragto xirfadlayaasha la midka ah.</div>;
//     }

//     return (
//         <div>
//             <h2>Matched Talents for Job: {currentJobId}</h2>
//             <MatchedTlent jobId={currentJobId} /> {/* Ensure a valid jobId is passed here */}
//         </div>
//     );
// }

// export default JobDetailsPage;