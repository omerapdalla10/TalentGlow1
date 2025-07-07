import React, { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { UserProvider } from "./context/UserContext";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Loading from "./Components/Loading";
// import SessionManager from "./Components/SessionManager";
import ProfileFortakent from "./pages/ProfileFortakent";
import BuildResume from './pages/BuildResume';
import EmployeeProfile from "./pages/EmployeeProfile";

const Home = lazy(() => import("./pages/Home"));
const Pricing = lazy(() => import("./pages/Pricing"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Hire = lazy(() => import("./pages/Hire"));
const Singup = lazy(() => import("./pages/Singup"));
const EmployerSignup = lazy(() => import("./pages/EmployerSignup"));
const Postjob = lazy(() => import("./pages/Postjob"));
const Speyment = lazy(() => import("./pages/Speyment"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const TalentProfile = lazy(() => import("./pages/TalentProfile"));
const Reccomention = lazy(() => import("./pages/Reccomention"));
const MatchedTlent = lazy(() => import("./pages/MatchedTlent"));
const JobProfile = lazy(() => import("./pages/JobProfile"));
const ProfileTalent = lazy(() => import("./pages/ProfileTalent"));
const Skills = lazy(() => import("./pages/Skills"));
const Forgetpass = lazy(() => import("./pages/Forgetpass"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const DashboardEmp = lazy(() => import("./pages/DashboardEmp"));
const VerificationCode = lazy(() => import("./pages/VerificationCode"));
const VerificationSuccess = lazy(() => import("./pages/VerificationSuccess"));
const EmailVerificationSuccess = lazy(() => import("./pages/EmailVerificationSuccess"));

const AppLayout = ({ children, showHeader = true }) => (
  <div>
    {showHeader && <Header />}
    {children}
    <Footer />
  </div>
);

function App() {
  return (
    <UserProvider>
      {/* <SessionManager /> */}
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route
            path="/"
            element={
              <AppLayout>
                <Home />
              </AppLayout>
            }
          />
          <Route
            path="/Home"
            element={
              <AppLayout>
                <Home />
              </AppLayout>
            }
          />
          <Route
            path="/Pricing"
            element={
              <AppLayout>
                <Pricing />
              </AppLayout>
            }
          />
          <Route
            path="/About"
            element={
              <AppLayout>
                <About />
              </AppLayout>
            }
          />
          <Route
            path="/Contact"
            element={
              <AppLayout showHeader={false}>
                <Contact />
              </AppLayout>
            }
          />
          <Route
            path="/Hire"
            element={
              <AppLayout>
                <Hire />
              </AppLayout>
            }
          />
          <Route
            path="/Singup"
            element={
              <AppLayout showHeader={false}>
                <Singup />
              </AppLayout>
            }
          />
          <Route
            path="/Employer"
            element={
              <AppLayout showHeader={false}>
                <EmployerSignup />
              </AppLayout>
            }
          />
          <Route
            path="/Postjob"
            element={
              <AppLayout showHeader={false}>
                <Postjob />
              </AppLayout>
            }
          />
          <Route
            path="/MatchTalent"
            element={
              <AppLayout>
                <MatchedTlent />
              </AppLayout>
            }
          />
          <Route
            path="/JobPro"
            element={
              <AppLayout showHeader={false}>
                <JobProfile />
              </AppLayout>
            }
          />

          <Route
            path="/Speyment"
            element={
              <AppLayout showHeader={false}>
                <Speyment />
              </AppLayout>
            }
          />
          <Route
            path="/Login"
            element={
              <AppLayout>
                <LoginPage />
              </AppLayout>
            }
          />
          <Route
            path="/verification"
            element={
              <AppLayout showHeader={false}>
                <VerificationCode />
              </AppLayout>
            }
          />
          <Route
            path="/verification-success"
            element={
              <AppLayout showHeader={false}>
                <VerificationSuccess />
              </AppLayout>
            }
          />
          <Route
            path="/verify-email/:token"
            element={
              <AppLayout showHeader={false}>
                <EmailVerificationSuccess />
              </AppLayout>
            }
          />
          <Route
            path="/Talentpro"
            element={
              <AppLayout>
                <TalentProfile />
              </AppLayout>
            }
          />
          <Route
            path="/Reccoment"
            element={
              <AppLayout showHeader={false}>
                <Reccomention />
              </AppLayout>
            }
          />
          <Route
            path="/Profile"
            element={
              <AppLayout showHeader={false}>
                <ProfileTalent />
              </AppLayout>
            }
          />
          <Route
            path="/Skills&Education"
            element={
              <AppLayout showHeader={false}>
                <Skills />
              </AppLayout>
            }
          />
          <Route
            path="/Forgetpassaword"
            element={
              <AppLayout showHeader={false}>
                <Forgetpass />
              </AppLayout>
            }
          />
          <Route
            path="/Resetpassaword"
            element={
              <AppLayout showHeader={false}>
                <ResetPassword />
              </AppLayout>
            }
          />
          <Route
            path="/DashboardEmp"
            element={
              <AppLayout showHeader={false}>
                <DashboardEmp />
              </AppLayout>
            }
          />
          <Route  
            path="/PROforTalent"
            element={
              <AppLayout showHeader={false}>
                <ProfileFortakent />
              </AppLayout>
            }
          />
          <Route    
            path="/EmplyeProfile"
            element={
              <AppLayout showHeader={false}>
                {/* <Header/> */}
                <EmployeeProfile />
              </AppLayout>
            }
          />

          
          <Route path='/build-resume' element={<BuildResume />} />
        </Routes>
      </Suspense>
    </UserProvider>
  );
}

export default App;
