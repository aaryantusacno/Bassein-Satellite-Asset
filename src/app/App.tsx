import { useState, useEffect } from 'react';
import { ChevronDown, LogIn, LogOut, Droplets, Flame, CloudRain, Gauge, FileText, ChevronRight, Database, ClipboardList, TrendingUp, BookOpen, BarChart3, FileSpreadsheet, Users, Network, FileQuestion, Wrench, FolderOpen, BookMarked, ChevronLeft, Gift, Sun, Moon, X } from 'lucide-react';
import ongcLogo from '../imports/ongcLogo.jpg';
import ParticleBackground from './components/ParticleBackground';
import { api } from '../services/api';


export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [seniorOfficerSlide, setSeniorOfficerSlide] = useState(0);
  const [technicalSlide, setTechnicalSlide] = useState(0);
  const [gallerySlideIndex, setGallerySlideIndex] = useState(0);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [selectedEventImage, setSelectedEventImage] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [isUpdateMode, setIsUpdateMode] = useState(false);
    const [isAssetInfoModalOpen, setIsAssetInfoModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isMonthlyReportModalOpen, setIsMonthlyReportModalOpen] = useState(false);
  const [isDoLettersModalOpen, setIsDoLettersModalOpen] = useState(false);
  const [isAnnualReportModalOpen, setIsAnnualReportModalOpen] = useState(false);
  const [isReportsAndManualsModalOpen, setIsReportsAndManualsModalOpen] = useState(false);
  const [reportsSearchQuery, setReportsSearchQuery] = useState('');
  const [isLightMode, setIsLightMode] = useState(true);
  const [currentTime] = useState(new Date());
  
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [cpfInput, setCpfInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeUploadTask, setActiveUploadTask] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<{ name: string, cpf: string } | null>(null);

  
  const [edManagerInfo, setEdManagerInfo] = useState<any>({ name: 'Sh. Neeraj Lal', designation: 'ED-Asset Manager', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format' });
  const [seniorOfficers, setSeniorOfficers] = useState<any[]>([]);
  const [technicalSessions, setTechnicalSessions] = useState<any[]>([]);
  const [galleryImages, setGalleryImages] = useState<any[]>([]);
  const [internalOrders, setInternalOrders] = useState<any[]>([]);
  const [slides, setSlides] = useState<any[]>([]);
  const [annualReports, setAnnualReports] = useState<any[]>([]);
  const [doLetters, setDoLetters] = useState<any[]>([]);
  const [reportsAndManuals, setReportsAndManuals] = useState<any[]>([]);
  const [monthlyReports, setMonthlyReports] = useState<any[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const backendUrl = 'http://localhost:5000';

  const birthdays = [{ name: 'Aarav Patel', designation: 'Production Engineer' }, { name: 'Priya Sharma', designation: 'Geologist' }];
  const superannuations = [{ name: 'Vikram Singh', designation: 'Chief Engineer' }];

  const handleLogout = () => {
    setAdminUser(null);
    setIsUpdateMode(false);
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const fetchSafe = async (endpoint: string) => {
          try { return await api.get(endpoint); } catch { return null; }
        };

        const [edRes, officersRes, techRes, galleryRes, ordersRes, slidesRes, annualRes, doLettersRes, monthlyProdRes, reportsManualsRes, monthlyRes] = await Promise.all([
          fetchSafe('/modules/Upload%20Images%20of%20ED'),
          fetchSafe('/modules/UPLOAD%20SENIOR%20OFFICIALS%20IMAGES'),
          fetchSafe('/modules/Upload%20Technical%20Sessions'),
          fetchSafe('/modules/Upload%20Gallery%20Images'),
          fetchSafe('/modules/Upload%20Internal%20Orders'),
          fetchSafe('/modules/Upload%20Sliding%20Images'),
          fetchSafe('/modules/Upload%20Annual%20Reports'),
          fetchSafe('/modules/Upload%20DO%20Letters'),
          fetchSafe('/modules/Upload%20Monthly%20Production%20Plan'),
          fetchSafe('/modules/Upload%20Reports%20and%20Manuals'),
          fetchSafe('/modules/Upload%20Monthly%20Reports')
        ]);

        if (edRes && edRes.length > 0) {
          const latestED = edRes[0];
          setEdManagerInfo({
            name: latestED.name || 'Sh. Neeraj Lal',
            designation: latestED.designation || 'ED-Asset Manager',
            img: latestED.photograph ? `${backendUrl}${latestED.photograph}` : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format'
          });
        }
        
        if (officersRes && officersRes.length > 0) {
          setSeniorOfficers(officersRes.map((o: any) => ({
            name: o.name,
            designation: o.designation,
            img: o.photograph ? `${backendUrl}${o.photograph}` : 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=400&fit=crop&auto=format'
          })));
        }

        if (techRes && techRes.length > 0) {
          setTechnicalSessions(techRes.map((t: any) => t.presentation_file ? `${backendUrl}${t.presentation_file}` : 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=600&h=400&fit=crop&auto=format'));
        }

        if (galleryRes && galleryRes.length > 0) {
          setGalleryImages(galleryRes.map((g: any) => g.image_path ? `${backendUrl}${g.image_path}` : 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop&auto=format'));
        }

        if (ordersRes && ordersRes.length > 0) {
          setInternalOrders(ordersRes.map((o: any) => {
            const ext = o.file_upload ? o.file_upload.split('.').pop().toUpperCase() : 'PDF';
            return {
              title: o.order_title,
              date: o.order_date ? new Date(o.order_date).toISOString().split('T')[0] : '',
              type: ext,
              fileUrl: o.file_upload ? `${backendUrl}${o.file_upload}` : ''
            };
          }));
        }

        if (slidesRes && slidesRes.length > 0) {
          setSlides(slidesRes.map((s: any) => s.banner_image ? `${backendUrl}${s.banner_image}` : 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&h=600&fit=crop&auto=format'));
        }

        if (annualRes) setAnnualReports(annualRes);
        if (doLettersRes) setDoLetters(doLettersRes);
        if (monthlyRes) setMonthlyReports(monthlyRes);
        
        const combinedReports = [];
        if (monthlyProdRes) combinedReports.push(...monthlyProdRes.map((r: any) => ({ ...r, category: 'Production Plan' })));
        if (reportsManualsRes) combinedReports.push(...reportsManualsRes.map((r: any) => ({ ...r, category: 'Manual' })));
        setReportsAndManuals(combinedReports);

      } catch (err) {
        console.error("Error fetching dynamic data:", err);
      }
    };
    fetchDashboardData();
  }, [refreshKey]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeniorOfficerSlide((prev) => (prev + 1) % seniorOfficers.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [seniorOfficers.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTechnicalSlide((prev) => (prev + 1) % technicalSessions.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [technicalSessions.length]);

  useEffect(() => {
    if (galleryImages.length > 0 && !isGalleryModalOpen) {
      const timer = setInterval(() => {
        setGallerySlideIndex((prev) => (prev + 2) % galleryImages.length);
      }, 3500);
      return () => clearInterval(timer);
    }
  }, [galleryImages.length, isGalleryModalOpen]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevOfficer = () => {
    setSeniorOfficerSlide((prev) => (prev - 1 + seniorOfficers.length) % seniorOfficers.length);
  };

  const handleNextOfficer = () => {
    setSeniorOfficerSlide((prev) => (prev + 1) % seniorOfficers.length);
  };



  return (
    <div className={`min-h-screen font-['Inter'] relative transition-colors duration-1000 ${isLightMode ? 'light-theme text-slate-800' : 'text-slate-100 bg-[#061022]'}`}>
      {/* Abstract Background */}
      <div className="fixed inset-0 z-0">
        <ParticleBackground isLightMode={isLightMode} />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
      
      {/* Navigation Bar */}
      <nav className="bg-white/10 backdrop-blur-[18px] border-b border-white/20 sticky top-0 z-50 h-16 flex items-center shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all duration-500">
        <div className="w-full px-8 flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center gap-4 flex-shrink-0 mr-8">
            <img
              src={ongcLogo}
              alt="ONGC Logo"
              className="w-14 h-14 object-contain rounded-lg shadow-lg"
            />
            <span className="text-lg font-semibold whitespace-nowrap text-white">
              Bassein & Satellite Asset
            </span>
          </div>

          {/* Navigation Menu */}
          <div className="flex items-center gap-2 justify-end flex-1 flex-wrap lg:flex-nowrap">
            <NavItem label="Home" />
            <DropdownNav
              label="Organograms"
              items={['B&S Asset']}
            />
            <NavItem label="Projects & Reports" />
            <NavItem label="NTA-PS" />
            <DropdownNav
              label="Departments"
              items={['Technical Cell', { label: 'Surface', subItems: ['Artificial Lift'] }, 'SubSurface', 'HSE', 'Maintenance', 'MM', 'Finance', 'Infocom', 'Chemistry', 'War-Room']}
            />
            <DropdownNav
              label="Platforms"
              items={[{ label: 'BPA', url: '/BPA_Report.pdf' }, 'BPB', 'NBP', 'Tapti', 'Panna', 'B-193']}
            />
            <DropdownNav
              label="IDAS"
              items={['IDAS', 'IDAS Manual']}
            />
            <DropdownNav
              label="Important Links"
              items={[
                { label: 'IRR', url: 'http://10.208.188.44:8080/irr/IRRHome.php' },
                { label: 'Disha', url: 'https://keycloak.ongc.co.in/realms/ongcrealm/login-actions/authenticate?client_id=https%3A%2F%2Fdisha-cpconsole.ongc.co.in%2Fibm%2Fsaml20%2FdefaultSP&tab_id=Fs1nhEBfEpk' },
                { label: 'EnerGPT', url: 'https://energpt.ongc.co.in/auth?redirect=%2F' },
                { label: 'Webice', url: 'https://icesso.ongc.co.in/saml2/idp/sso?SAMLRequest=fZFRa4MwEMe%2FiqTPJjE6q0GFsjIobKOsYw97S2NsA5q4XMTt2y91g%2FWle7mHu9%2FB%2F3dXbSZ%2FNi%2FqY1Lgo20o2givranR2fsROCFaKgCLrTlJLC3WhoAYekZ0O5IwQNFuW6MDLbo0V8d1vGasjLNjUcZFykS8LtusbfMiz7MkoACT2hnwwvgaMcrymOZxcvdKS54VPClxkabvKHpTDpYQDFMUfQ69gRpNznArQAM3YlDAveSHzdMjDwwfnfVW2v4X5gbY%2FwsCQLmL6N9G9uMclOd5xnOKrTsRRmlCaEYCpIxc%2FdHpDZoSWl7oFvRphZoqJOGLtmtmdQzHjA77ilx1q%2BcQbrfd217Lr2jT93a%2Bd0p4VaNO9KBQ9GDdIPxtnwQnS0e3cbegfDIwKqk7rVpEmopcf7n5Bg%3D%3D&RelayState=oucfkkfkcrwf&SigAlg=http%3A%2F%2Fwww.w3.org%2F2000%2F09%2Fxmldsig%23rsa-sha1&Signature=cp5viCxvl03RutLAShkTVhQOJTc8lrWuUMHVvSmgwhkoBLHK7P7RoGLE1mEOTS6VhhR7w4Za9je7sLIzGWkzmhmGMBRLr2H4DPFV%2FHfOsuR4zbGkReIdpQJwhaYCrzB%2FJAloX3on3hp0N%2Bh4BWR4Kl1udPmqAs%2FLB5Ew4HmJNXlYasDzsetJs%2FzAKiPU8LAwsgDWSkTnhTWoaY1IXxTuC6AqjxD9Krvs7o%2FQqW3sztFTuICTodswE3Q4DwvEGhxgHI%2BLL9go8qnugWPbEqYls2IB9UxAhqnK7m5c7h4197Itjas594VJw4WOkR5gfaS62H5bJM46M772buFV1yrMLQ%3D%3D' },
                { label: 'Reports', url: 'https://reports.ongc.co.in/' },
                { label: 'Mail', url: 'https://mail.ongc.co.in/' },
                { label: 'EPINET', url: 'https://epinetmum.ongc.co.in/epinet/default.aspx' },
                { label: 'Quiz', url: 'http://bns.ongc.co.in/bns/officequiz.php' }
              ]}
            />
            <NavItem label="Telephone Directory" />
            
            {/* Clock */}
            <div className="ml-2 px-3 py-1.5 bg-white/10 rounded-xl border border-white/10 text-white font-mono text-sm shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-md flex items-center justify-center min-w-[80px]">
              {currentTime.toLocaleTimeString()}
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={() => setIsLightMode(!isLightMode)} 
              className="ml-1 p-1.5 bg-white/20 hover:bg-white/30 text-white rounded-xl border border-white/10 transition-colors duration-200 shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-md"
              aria-label="Toggle Theme"
            >
              {isLightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {adminUser ? (
              <div className="flex items-center gap-1 ml-1">
                <button onClick={() => setIsUpdateMode(true)} className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white rounded-xl border border-white/10 transition-colors duration-200 flex items-center gap-1.5 text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-md">
                  <Database className="w-3.5 h-3.5" />
                  <span className="hidden 2xl:inline">Update Data</span>
                  <span className="2xl:hidden">Update</span>
                </button>
                <button onClick={handleLogout} className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white always-white rounded-xl transition-colors duration-200 flex items-center gap-1.5 text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-md border border-red-700/50">
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden 2xl:inline">Logout</span>
                </button>
              </div>
            ) : (
              <button onClick={() => setIsLoginModalOpen(true)} className="ml-1 px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white rounded-xl border border-white/10 transition-colors duration-200 flex items-center gap-1.5 text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-md">
                <LogIn className="w-3.5 h-3.5" />
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Running Announcement Bar */}
      <div className="bg-white/10 backdrop-blur-[18px] border-b border-white/20 font-medium py-2 overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.1)]">
        <div className="animate-marquee hover:[animation-play-state:paused] whitespace-nowrap flex items-center">
          {[1, 2, 3, 4].map((key) => (
            <div key={key} className="flex items-center space-x-16 px-8 text-sm">
              <a href="#" className="text-blue-600 dark:text-blue-400 font-bold hover:underline transition-colors">
                Message from ED-Asset Manager, B&S Asset
              </a>
              <span className="text-slate-200 font-semibold">
                Welcome to Bassein and Satellite Asset
              </span>
              <a href="#" className="text-red-600 dark:text-red-400 font-bold hover:underline transition-colors">
                Monthly Production Plan
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      {isUpdateMode ? (
        <main className="w-full px-8 py-8 flex-1 flex flex-col max-w-[1920px] mx-auto">
          <div className="w-full h-full flex flex-col bg-white/5 backdrop-blur-[18px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group rounded-3xl p-8 animate-in fade-in zoom-in duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-purple-500/5"></div>
            <div className="relative z-10 flex items-center justify-between mb-8 border-b border-white/20 pb-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <Database className="w-6 h-6 text-cyan-400" />
                Data Update Portal
              </h2>
              <div className="flex items-center gap-3">
                <button onClick={() => setIsUpdateMode(false)} className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors text-sm font-medium border border-white/20 flex items-center gap-2">
                  <ChevronLeft className="w-4 h-4" />
                  Back to Dashboard
                </button>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 overflow-y-auto pr-2 pb-4">
              {[
                { label: 'Delete', color: 'bg-red-500/10 text-cyan-400 border-red-500/30 hover:bg-red-500/20', icon: <X className="w-6 h-6 opacity-80 group-hover:opacity-100 transition-opacity" /> },
                { label: 'Upload Images of ED' },
                { label: 'UPLOAD SENIOR OFFICIALS IMAGES' },
                { label: 'Upload Sliding Images' },
                { label: 'Upload Gallery Images' },
                { label: 'Upload Organogram B&S Asset' },
                { label: 'Upload Organogram SST' },
                { label: 'Upload Organogram ST' },
                { label: 'Upload Monthly Production Plan' },
                { label: 'Upload Message from ED-Asset Manager' },
                { label: 'Upload Reports and Manuals' },
                { label: 'Upload Internal Orders' },
                { label: 'Upload Annual Reports' },
                { label: 'Upload Monthly Reports' },
                { label: 'Upload DO Letters' },
                { label: 'Upload Telephone Directory' },
                { label: 'Upload BPA Highlights' },
                { label: 'Upload BPA Reports' },
                { label: 'Upload BPA Trainings' },
                { label: 'Upload BPA Misc' },
                { label: 'Upload Technical Sessions' },
              ].map((btn, i) => (
                <button
                  key={i}
                  onClick={() => setActiveUploadTask(btn.label)}
                  className={`flex flex-col items-center justify-center p-6 text-center gap-3 rounded-2xl border transition-all duration-300 bg-white/5 border-white/20 hover:bg-white/10 hover:border-white/30 text-blue-100 hover:text-white group shadow-sm hover:shadow-lg `}
                >
                  <Database className="w-8 h-8 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all text-cyan-400" />
                  <span className="text-sm font-semibold">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </main>
      ) : (
      <main className="w-full px-8 py-8 flex-1 flex flex-col max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
          {/* Left Column */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            {/* ED ASSET-MANAGER */}
            <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group p-6 flex flex-col lg:h-[520px]">
              <h3 className="text-lg font-bold mb-4 border-b-2 border-blue-500/40 text-white force-white-header bg-blue-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">ED ASSET-MANAGER</h3>
              <div className="bg-black/20 rounded-2xl mb-4 overflow-hidden flex-1 relative border border-white/10">
                <img
                  src={edManagerInfo.img}
                  alt="ED Asset Manager"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <p className="text-base font-semibold text-white">{edManagerInfo.name}</p>
                <p className="text-sm text-blue-200">{edManagerInfo.designation}</p>
              </div>
            </div>            {/* SENIOR OFFICERS */}
            <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col lg:h-[430px]">
              <h3 className="text-lg font-bold mb-4 border-b-2 border-indigo-500/40 text-white force-white-header bg-indigo-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">SENIOR OFFICERS</h3>
              <div className="relative flex-1 rounded-2xl overflow-hidden">
                {seniorOfficers.map((officer, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === seniorOfficerSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <img
                      src={officer.img}
                      alt={officer.name}
                      className="w-full h-64 object-cover rounded-2xl border border-white/10"
                    />
                    <div className="mt-3 text-center">
                      <p className="font-semibold text-white">{officer.name}</p>
                      <p className="text-sm text-blue-200">{officer.designation}</p>
                    </div>
                  </div>
                ))}
                {/* Navigation Buttons */}
                <button
                  onClick={handlePrevOfficer}
                  className="absolute left-2 top-28 bg-white/20 hover:bg-white/30 backdrop-blur-md p-2 rounded-full border border-white/20 shadow-lg text-white transition-colors"
                  aria-label="Previous officer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextOfficer}
                  className="absolute right-2 top-28 bg-white/20 hover:bg-white/30 backdrop-blur-md p-2 rounded-full border border-white/20 shadow-lg text-white transition-colors"
                  aria-label="Next officer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>            {/* Birthdays */}
            <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col lg:h-[400px]">
              <h3 className="text-lg font-bold mb-4 border-b-2 border-rose-500/40 text-white force-white-header bg-rose-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">
                Birthdays On {currentMonth.toLocaleString('default', { month: 'long' })}-{new Date().getDate()}
              </h3>
              <div className="space-y-3 flex-1 flex flex-col justify-center">
                {birthdays.map((person, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-2xl p-3 border border-white/10 transition-colors">
                    <div className="bg-blue-500/20 p-2 rounded-xl text-cyan-400">
                      <Gift className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-pink-400 drop-shadow-[0_0_5px_rgba(244,114,182,0.5)]">{person.name}</p>
                      <p className="text-xs text-blue-200">{person.designation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>            
            
            {/* Superannuations */}
            <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col flex-1">
              <h3 className="text-lg font-bold mb-4 border-b-2 border-amber-500/40 text-white force-white-header bg-amber-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">
                Superannuations - {currentMonth.toLocaleString('default', { month: 'long' })}
              </h3>
              <div className="space-y-3 flex-1 flex flex-col justify-center">
                {superannuations.map((person, index) => (
                  <div key={index} className="bg-white/5 hover:bg-white/10 rounded-2xl p-3 border border-white/10 transition-colors">
                    <p className="font-semibold text-sm text-amber-400 drop-shadow-[0_0_5px_rgba(251,191,36,0.5)]">{person.name}</p>
                    <p className="text-xs text-blue-200 mt-0.5">{person.designation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center Column */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Top Stories */}
            <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col lg:h-[520px]">
              <div className="mb-4 border-b-2 border-red-500/40 bg-red-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl force-white-header">
                <p className="text-sm text-white/80 uppercase tracking-wide font-semibold">Latest Updates</p>
                <h2 className="text-xl font-bold text-white">Top Stories</h2>
              </div>
              <div className="relative flex-1 bg-black/20 border border-white/10 rounded-2xl overflow-hidden group">
                {slides.map((slide, index) => (
                  <div key={index} className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
                    <img
                      src={slide}
                      alt={`Slide ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent p-6 flex flex-col justify-end">
                      <h4 className="always-white text-lg font-bold drop-shadow-md">Asset Operation Update {index + 1}</h4>
                      <p className="always-white opacity-90 text-sm drop-shadow-sm mt-1">Important information regarding the latest offshore activities.</p>
                    </div>
                  </div>
                ))}

                {/* Navigation Buttons */}
                <button
                  onClick={handlePrevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-lg"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-lg"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                        index === currentSlide ? 'bg-primary w-6' : 'bg-border'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>            {/* Internal Orders and Technical Sessions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
              {/* Internal Orders */}
              <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col lg:h-[430px]">
                <h3 className="text-lg font-bold mb-4 border-b-2 border-emerald-500/40 text-white force-white-header bg-emerald-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">Internal Orders and Reports</h3>
                <div className="space-y-3 flex-1 overflow-y-auto pr-2">
                  {internalOrders.map((order, index) => (
                    <a key={index} href={order.fileUrl || '#'} target="_blank" rel="noopener noreferrer" download className="block bg-white/5 hover:bg-white/10 hover:border-white/30 rounded-2xl p-3 border border-white/10 transition-colors duration-200 cursor-pointer group">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-sm text-white group-hover:text-cyan-300 transition-colors">{order.title}</p>
                          <p className="text-xs text-blue-200 mt-1">{order.date}</p>
                        </div>
                        <FileText className="w-4 h-4 text-blue-300 group-hover:text-cyan-400 transition-colors" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>              {/* Technical Sessions */}
              <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col lg:h-[430px]">
                <h3 className="text-lg font-bold mb-4 border-b-2 border-purple-500/40 text-white force-white-header bg-purple-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">Technical Sessions</h3>
                <div className="relative flex-1 bg-black/20 border border-white/10 rounded-2xl overflow-hidden mb-4">
                  {technicalSessions.map((session, index) => (
                    <img
                      key={index}
                      src={session}
                      alt={`Technical Session ${index + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                        index === technicalSlide ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-blue-100 leading-relaxed font-medium">
                  Join our monthly technical sessions covering latest advancements in offshore production,
                  safety protocols, and operational excellence.
                </p>
              </div>
            </div>

            {/* Gallery */}
            <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col lg:h-[400px]">
              <h3 className="text-lg font-bold mb-4 border-b-2 border-violet-500/40 text-white force-white-header bg-violet-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">Gallery</h3>
              <div className="flex gap-4 flex-1 items-center justify-center relative">
                {galleryImages.length > 0 && (
                  <>
                    <div className="relative w-1/2 h-full rounded-2xl overflow-hidden border border-white/10 hover:shadow-lg transition-all duration-300 cursor-pointer shadow-sm group" onClick={() => { setSelectedEventImage(galleryImages[gallerySlideIndex % galleryImages.length]); setIsGalleryModalOpen(true); }}>
                      <img
                        src={galleryImages[gallerySlideIndex % galleryImages.length]}
                        alt={`Gallery ${gallerySlideIndex + 1}`}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-center p-4">
                        <span className="text-white font-bold text-lg mb-1">Event {gallerySlideIndex + 1}</span>
                        <span className="text-white/80 text-xs mb-3 line-clamp-2">Annual gathering and celebrations for the team.</span>
                        <span className="text-cyan-400 font-semibold backdrop-blur-sm bg-white/10 px-4 py-2 rounded-xl text-xs">View Gallery</span>
                      </div>
                    </div>
                    {galleryImages.length > 1 && (
                      <div className="relative w-1/2 h-full rounded-2xl overflow-hidden border border-white/10 hover:shadow-lg transition-all duration-300 cursor-pointer shadow-sm group" onClick={() => { setSelectedEventImage(galleryImages[(gallerySlideIndex + 1) % galleryImages.length]); setIsGalleryModalOpen(true); }}>
                        <img
                          src={galleryImages[(gallerySlideIndex + 1) % galleryImages.length]}
                          alt={`Gallery ${gallerySlideIndex + 2}`}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-center p-4">
                          <span className="text-white font-bold text-lg mb-1">Event {gallerySlideIndex + 2}</span>
                          <span className="text-white/80 text-xs mb-3 line-clamp-2">Official ceremony and operational highlights.</span>
                          <span className="text-cyan-400 font-semibold backdrop-blur-sm bg-white/10 px-4 py-2 rounded-xl text-xs">View Gallery</span>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Calendar and Quick Access */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
              {/* Calendar */}
              <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4 border-b-2 border-sky-500/40 bg-sky-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl text-white force-white-header">
                  <h3 className="text-lg font-bold text-white force-white-header">Calendar</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrevMonth}
                      className="bg-white/10 hover:bg-white/20 border border-white/10 p-1.5 rounded-2xl transition-colors duration-200 text-white"
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-semibold min-w-[120px] text-center text-white">
                      {currentMonth.toLocaleString('default', { month: 'long' })} {currentMonth.getFullYear()}
                    </span>
                    <button
                      onClick={handleNextMonth}
                      className="bg-white/10 hover:bg-white/20 border border-white/10 p-1.5 rounded-2xl transition-colors duration-200 text-white"
                      aria-label="Next month"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <div className="grid grid-cols-7 gap-2 text-center mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                      <div key={day} className="text-xs font-semibold text-blue-200">{day}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-2 text-center">
                    {Array.from({ length: getDaysInMonth(currentMonth).firstDay }, (_, i) => (
                      <div key={`empty-${i}`} className="text-sm py-2"></div>
                    ))}
                    {Array.from({ length: getDaysInMonth(currentMonth).daysInMonth }, (_, i) => i + 1).map((day) => {
                      const isToday = currentMonth.getMonth() === new Date().getMonth() && currentMonth.getFullYear() === new Date().getFullYear() && day === new Date().getDate();
                      return (
                        <div
                          key={day}
                          className={`text-sm py-2 rounded-2xl cursor-pointer transition-colors duration-200 ${
                            isToday
                              ? 'bg-cyan-500 text-white font-bold shadow-md hover:bg-cyan-400'
                              : 'hover:bg-white/20 text-blue-100 font-medium'
                          }`}
                        >
                          {day}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Quick Access Buttons */}
              <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col">
                <h3 className="text-lg font-bold mb-4 border-b-2 border-teal-500/40 text-white force-white-header bg-teal-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">Quick Access</h3>
                <div className="grid grid-cols-2 gap-4 flex-1">
                  <QuickButton icon={<Users className="w-5 h-5 text-cyan-400" />} label="Directory" colorClass="bg-cyan-500/10 border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-500/40" />
                  <QuickButton icon={<Network className="w-5 h-5 text-indigo-400" />} label="Organogram" colorClass="bg-indigo-500/10 border-indigo-500/20 hover:bg-indigo-500/20 hover:border-indigo-500/40" />
                  <QuickButton onClick={() => window.open('http://bns.ongc.co.in/bns/officequiz.php', '_blank')} icon={<FileQuestion className="w-5 h-5 text-rose-400" />} label="Quiz Portal" colorClass="bg-rose-500/10 border-rose-500/20 hover:bg-rose-500/20 hover:border-rose-500/40" />
                  <QuickButton icon={<Wrench className="w-5 h-5 text-amber-400" />} label="PDF Tools" colorClass="bg-amber-500/10 border-amber-500/20 hover:bg-amber-500/20 hover:border-amber-500/40" />
                  <QuickButton onClick={() => window.open('https://mmportal.ongc.co.in/login', '_blank')} icon={<FolderOpen className="w-5 h-5 text-emerald-400" />} label="MM Manual" colorClass="bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-500/40" />
                  <QuickButton onClick={() => window.open('https://mmportal.ongc.co.in/login', '_blank')} icon={<BookMarked className="w-5 h-5 text-fuchsia-400" />} label="BDP" colorClass="bg-fuchsia-500/10 border-fuchsia-500/20 hover:bg-fuchsia-500/20 hover:border-fuchsia-500/40" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            {/* Production Details */}
            <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col lg:h-[982px]">
              <h3 className="text-lg font-bold mb-4 border-b-2 border-orange-500/40 text-white force-white-header bg-orange-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">Production Details</h3>
              <p className="text-center text-sm text-blue-200 mb-4 font-semibold bg-black/20 py-2 rounded-xl border border-white/5">Production on {new Date().toISOString().split('T')[0]}</p>

              <div className="flex-1 flex flex-col justify-around">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-500/10 hover:bg-blue-500/20 transition-all duration-300 rounded-2xl p-4 text-center border border-blue-500/30 group shadow-[0_4px_12px_rgba(59,130,246,0.1)] hover:shadow-[0_4px_16px_rgba(59,130,246,0.2)] aspect-square flex flex-col items-center justify-center">
                    <Droplets className="w-6 h-6 mx-auto mb-2 text-blue-400 group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors duration-200">Total Oil</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <p className="text-2xl font-bold text-slate-100 drop-shadow-sm">4,523</p>
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">BOPD</p>
                  </div>
                  <div className="bg-amber-500/10 hover:bg-amber-500/20 transition-all duration-300 rounded-2xl p-4 text-center border border-amber-500/30 group shadow-[0_4px_12px_rgba(245,158,11,0.1)] hover:shadow-[0_4px_16px_rgba(245,158,11,0.2)] aspect-square flex flex-col items-center justify-center">
                    <Flame className="w-6 h-6 mx-auto mb-2 text-amber-400 group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors duration-200">Total Gas</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <p className="text-2xl font-bold text-slate-100 drop-shadow-sm">12.4</p>
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">MMSCFD</p>
                  </div>
                  <div className="bg-emerald-500/10 hover:bg-emerald-500/20 transition-all duration-300 rounded-2xl p-4 text-center border border-emerald-500/30 group shadow-[0_4px_12px_rgba(16,185,129,0.1)] hover:shadow-[0_4px_16px_rgba(16,185,129,0.2)] aspect-square flex flex-col items-center justify-center">
                    <CloudRain className="w-6 h-6 mx-auto mb-2 text-emerald-400 group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors duration-200">Condensate</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <p className="text-2xl font-bold text-slate-100 drop-shadow-sm">856</p>
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">BOPD</p>
                  </div>
                  <div className="bg-indigo-500/10 hover:bg-indigo-500/20 transition-all duration-300 rounded-2xl p-4 text-center border border-indigo-500/30 group shadow-[0_4px_12px_rgba(99,102,241,0.1)] hover:shadow-[0_4px_16px_rgba(99,102,241,0.2)] aspect-square flex flex-col items-center justify-center">
                    <Gauge className="w-6 h-6 mx-auto mb-2 text-indigo-400 group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors duration-200">Water Inj.</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <p className="text-2xl font-bold text-slate-100 drop-shadow-sm">8,234</p>
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">BWPD</p>
                  </div>
                </div>

                <div className="mt-2">
                  <h4 className="text-sm font-semibold mb-3 text-cyan-400">Field Wise Production</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <FieldCard name="BPA" oil="1,200" gas="4.2" cond="300" water="2,100" colorClass="bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/30" />
                    <FieldCard name="BPB" oil="800" gas="5.1" cond="250" water="1,500" colorClass="bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30" />
                    <FieldCard name="B-193" oil="1,500" gas="2.1" cond="150" water="3,200" colorClass="bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30" />
                    <FieldCard name="D-1" oil="1,023" gas="1.0" cond="156" water="1,434" colorClass="bg-indigo-500/10 hover:bg-indigo-500/20 border-indigo-500/30" />
                  </div>
                </div>
              </div>
            </div>

            {/* Information Panel */}
            <div className="bg-white/10 backdrop-blur-[18px] rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group hover:border-white/30 p-6 flex flex-col lg:h-[400px]">
                <h3 className="text-lg font-bold mb-4 border-b-2 border-cyan-500/40 text-white force-white-header bg-cyan-500 px-6 py-4 -mx-6 -mt-6 rounded-t-3xl">Information Panel</h3>
                <div className="flex flex-col gap-2 flex-1 justify-center">
                <InfoButton onClick={() => setIsAssetInfoModalOpen(true)} icon={<Database className="w-4 h-4 text-blue-400" />} label="Asset Information" colorClass="bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20" />
                <InfoButton onClick={() => setIsMonthlyReportModalOpen(true)} icon={<BarChart3 className="w-4 h-4 text-emerald-400" />} label="Asset Monthly Report" colorClass="bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20" />
                <InfoButton onClick={() => setIsDoLettersModalOpen(true)} icon={<FileText className="w-4 h-4 text-amber-400" />} label="DO Letters" colorClass="bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20" />
                <InfoButton onClick={() => setIsAnnualReportModalOpen(true)} icon={<BookOpen className="w-4 h-4 text-fuchsia-400" />} label="Annual Report" colorClass="bg-fuchsia-500/10 border border-fuchsia-500/20 hover:bg-fuchsia-500/20" />
                <InfoButton icon={<ClipboardList className="w-4 h-4 text-rose-400" />} label="Daily Production Report" colorClass="bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20" />
                <InfoButton onClick={() => setIsReportsAndManualsModalOpen(true)} icon={<TrendingUp className="w-4 h-4 text-cyan-400" />} label="Monthly Production Plan" colorClass="bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20" />
                <InfoButton onClick={() => setIsReportsAndManualsModalOpen(true)} icon={<FileSpreadsheet className="w-4 h-4 text-indigo-400" />} label="Reports and Manuals" colorClass="bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20" />
              </div>
            </div>
          </div>
        </div>
      </main>
      )}

      {/* Footer */}
      <footer className="w-full mt-auto bg-white/5 backdrop-blur-[18px] border-t border-white/20 py-8 px-8 text-center text-slate-300">
        <div className="text-xs text-slate-400">
          <p className="text-slate-400">&copy; 2026 Oil and Natural Gas Corporation (ONGC). All Rights Reserved.</p>
          <button onClick={() => setIsContactModalOpen(true)} className="mt-2 text-slate-400 hover:text-white transition-colors cursor-pointer">Contact Information</button>
        </div>
      </footer>
      </div>

      {isGalleryModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-6xl h-[85vh] rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                Event Gallery
              </h3>
              <button onClick={() => setIsGalleryModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 p-8 overflow-hidden flex items-center justify-center bg-black/40">
              <img src={selectedEventImage || ''} alt="Event" className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)]" />
            </div>
          </div>
        </div>
      )}

      
      {isAssetInfoModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-5xl h-[85vh] rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                <Database className="w-5 h-5 text-cyan-400" />
                Asset Information
              </h3>
              <button onClick={() => setIsAssetInfoModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 p-8 overflow-y-auto custom-scrollbar text-slate-300 space-y-6">
              
              <h4 className="text-2xl font-bold text-white always-white">About Asset</h4>
              <p className="leading-relaxed text-sm md:text-base">
                Bassein & Satellite Asset, one of the four Offshore Assets of ONGC Limited, commenced its journey with the advent of Corporate Rejuvenation Campaign (CRC) and adoption of Asset based concept in August 2001 as a major gas producing Asset for managing the largest gas field of ONGC i.e. “Bassein” with additional mandate to monetize untapped resources locked up in nearby small & marginal satellite fields. Prior to the advent of Bassein and Satellite Asset, production commenced from Bassein Field in Sep-88 followed by the B-55 gas field in 1999-2000.
              </p>
              
              <div className="w-full rounded-2xl overflow-hidden border border-white/10">
                <img src="/asset-images/1.jpg" alt="Sample Image 1" className="w-full h-auto max-h-[400px] object-cover" />
              </div>

              <h4 className="text-2xl font-bold text-white always-white pt-4">Brief History (B&S Asset)</h4>
              <p className="leading-relaxed text-sm md:text-base">
                The Asset, initially set up for gas production from giant Bassein field and thus recognized as a gas producing Asset of ONGC, leaped forward with the monetization of NBP (D1), then the farthest marginal oil field located in deep continental shelf in Western Offshore, thus making its first appearance on the oil map of ONGC in Feb-06. In quick succession, SB-11 and Vasai East oil fields were developed and put on production in Jun-07 and May-08 respectively.
              </p>
              <p className="leading-relaxed text-sm md:text-base">
                Continuing the march with concerted efforts, C-series gas fields were added to the list of producing reservoirs in Sep-09. During 2011-12, B-22 cluster fields viz. B-22, BS-12/13 & B-149 and North Tapti gas fields were on the monetization ladder. B-193 cluster fields viz. B-193, B-172, B-178, B-28A, B-179, B-180 & B-23A were developed with installation of 5 wellhead platforms along with a process platform, a highly acclaimed achievement given the level of sourness being handled at the offshore platform process end itself. Lately, two more marginal fields viz. BSE-11 and B-147 were put on production in 2019 and 2020 respectively. During Dec-19, the Asset successfully took over Panna & Mukta fields from JV.
              </p>

              <div className="w-full rounded-2xl overflow-hidden border border-white/10">
                <img src="/asset-images/2.jpg" alt="Sample Image 2" className="w-full h-auto max-h-[400px] object-cover" />
              </div>

              <h4 className="text-2xl font-bold text-white always-white pt-4">Major Infrastructure/Activities</h4>
              <p className="leading-relaxed text-sm md:text-base">
                The Asset’s growth has been phenomenal during the last decade. As of now, Asset is operating in 12 oil fields and 16 gas fields with around 357 wells (185 oil producer, 165 gas producer and 7 water injector), 59 WHP, 5 process platforms and 1 FPSO with the largest geographical spread in Western Offshore. Despite operating in very diverse types of small, medium & large reservoirs with varying levels of subsurface & surface complexities, this Asset has now evolved as the highest producing Asset in terms of O+OEG along with achieving the highest productivity (Production/employee). The Asset is the 2nd largest oil producing Asset in ONGC and fuels more than one-third of India’s domestic gas production. With different phases of re-development of giant Bassein Field, the Asset had achieved its peak gas rate of 34 MMm3/d in 2001-02, peak oil production rates of 64131 bopd achieved in Apr-17. By the end of Dec-24, the Asset has cumulatively produced 555 BCM gas and 63 MMt of oil.
              </p>

              <div className="w-full rounded-2xl overflow-hidden border border-white/10">
                <img src="/asset-images/3.jpg" alt="Sample Image 3" className="w-full h-auto max-h-[400px] object-cover" />
              </div>

              <p className="leading-relaxed text-sm md:text-base">
                The gas production from Bassein field has been maintained at about 9.4 MMSCMD after 70.2% recovery and around 68.8% decline in reservoir pressure, which is a benchmark against any global analogous reservoir. This feat has been achieved by continuous reservoir performance review, timely infusion of infrastructure inputs by way of installation of two stages of Booster Compressors and drilling of additional wells ensuring uniform reservoir drainage. The cumulative gas production from the field crossed spectacular figure of 286.5 BCM in Dec-24 which is much higher than initially envisaged production by consultant of international repute. The 3rd stage of booster compressor at BPA and retrofitting of compressors at BPB to reduce the suction pressure in line with BPA had been commissioned. With these inputs, the field production is envisaged to be augmented and field life is expected to be further extended up to 2041-42 with close to 77% overall recovery.
              </p>

              <div className="w-full rounded-2xl overflow-hidden border border-white/10">
                <img src="/asset-images/4.jpg" alt="Sample Image 4" className="w-full h-auto max-h-[400px] object-cover" />
              </div>

              <p className="leading-relaxed text-sm md:text-base">
                The gas production from B-55 field has been maintained at about 1.05 MMSCMD after 25 years of production and 47.4% recovery, way beyond the initially envisaged 9 years of field life. The achievement is attributed through revisits/reassessment of the reservoir coupled with the need based timely well interventions. Additional development of the field has been completed with drilling of one well and one zone transfer to tap gas from shallow level high pressured Mahim & Heera formations and drilling of one well to monetize new structure B-55-5 in southern part of the field.
              </p>
              <p className="leading-relaxed text-sm md:text-base">
                The NBP (D1) field, one of the most promising oil producing fields of Western Offshore, was initially put on production with EPS Sagar Laxmi. Over the years, by continuous exploration & development activities adopting the philosophy of SIMEX (simultaneous exploration) and accretion of substantial in-place reserves, four development schemes have already been implemented in the field. The field has graduated from a marginal field to a major oil producing field touching a highest ever peak of 33970 BOPD in Jan-16 and today, is one of the leading oil fields of ONGC. The field has many unique features in its development process, majors being installation of a mobile production facilities placed on a modified jack up rig rechristened as EPS Sagar Laxmi, which was a novel concept for Indian Offshore for production from a water depth of 85-90m, FPSO for continuing the production, producing all wells on (ESP), introduction of cutting edge new technologies like Dual ESP and Y-tool to maintain production level and facilitate reservoir management.
              </p>

              <div className="w-full rounded-2xl overflow-hidden border border-white/10">
                <img src="/asset-images/5.jpg" alt="Sample Image 5" className="w-full h-auto max-h-[400px] object-cover" />
              </div>

              <p className="leading-relaxed text-sm md:text-base">
                With many challenges conquered through debottlenecking actions and going through the learning curve of ESP operation and deciphering reservoir complexities through robust reservoir modelling efforts, the exciting growth story of NBP field is set to continue with the upcoming 5th phase of development, which promises to be a precursor for new pinnacles for NBP.
              </p>
              <p className="leading-relaxed text-sm md:text-base">
                The Vasai East field reservoir having a large gas cap and being in hydrodynamic communication with adjacent Bassein field, is challenging to drill and complete because of the inherent risk of gas & water coning, permeability differences and declining reservoir pressure. Add-on is the development campaign, manifesting the application of state-of-the-art technologies viz. Karsts mapping to identify fractures/ sub surface complexities, segmented completion with sliding sleeves & swell packers, use of lite-crete cement for better cementation etc. The field achieved a peak oil production of about 20000 bopd in Jan’19 after the successful completion of the second phase of field development.
              </p>

              <div className="w-full rounded-2xl overflow-hidden border border-white/10">
                <img src="/asset-images/6.jpg" alt="Sample Image 6" className="w-full h-auto max-h-[400px] object-cover" />
              </div>

              <p className="leading-relaxed text-sm md:text-base">
                C-series cluster fields monetization started with the development of C-22, C-24, C-39 fields. The fields are characterized with a major challenge of unpredictable channel sand reservoirs and higher percentage of kaolinitic shale section of Daman formation resulting in unstable hole during the drilling operation, due to unconsolidated nature of Daman and Mahuva sandstone reservoirs, wells have been completed with gravel pack for the first time in Western Offshore. A gas production augmentation programme from C-series, with development of C-26 cluster implemented in 2016-17 under which three fields C-23, C-26, B-12-1 were put on production. The current gas production from the two schemes is around 2.20 MMSCMD.
              </p>
              <p className="leading-relaxed text-sm md:text-base">
                The ambitious Daman Development Project with objective of further development of C-24 field and monetization of B-12 fields after takeover of Tapti JV process facilities (TCPP & TPP) has been completed during 2019-20, currently producing 4.60 MMSCMD gas. Based on encouraging results in C-26 and B-12 fields and success in exploratory inputs in the area, Asset has firmed up proposal for Daman Upside Development which is expected to add another 4.89 MMSCMD of gas with drilling of 16 wells and commissioning of 4 new WHP.
              </p>
              <p className="leading-relaxed text-sm md:text-base">
                Another marginal field North Tapti has been monetized overcoming several challenges in view of shallow water depth, high water currents, shifting sands etc. It was successfully brought on production during 2011-12 through the existing JV infrastructure facilities at Suvali. Due to the unconsolidated nature of Daman and Mahim sandstone reservoirs, the wells in North Tapti have been completed with gravel pack. In the three wells, Expandable Sand Screen (ESS) completion has also been carried out for the first time in Western Offshore. After commissioning of new pipeline (NTP2 to NTP1) in Jun’24, production is restored to the level of 0.8 MMSCMD.
              </p>

              <div className="w-full rounded-2xl overflow-hidden border border-white/10">
                <img src="/asset-images/7.jpg" alt="Sample Image 7" className="w-full h-auto max-h-[400px] object-cover" />
              </div>

              <p className="leading-relaxed text-sm md:text-base">
                The marginal fields in and around B-22 & B-193 fields have been considered for development on cluster concept with broader strategy to share the processing facilities and other infrastructures among small marginal fields, resulting in improved economics on a collective frame. During 2011-12, B-22 cluster fields viz. B-22, BS-12/13 & B-149 have been monetized by drilling 8 wells from 3 well PF. In 2019-20 new field B-147 has been added in the cluster.
              </p>
              <p className="leading-relaxed text-sm md:text-base">
                The B-193A process platform was installed by novel Float over Technique for the first time minimizing offshore construction time and is designed for severe operating environments. The installation of Offshore Gas Sweetening plant to handle the highly sour gas is a first of its kind. First oil production from B-193 cluster fields commenced from B-172 field in Oct-13 and free gas production commenced in Nov-13 from B-23A Field. After commissioning of sour gas handling facility at B-193A Process platform, wells having high H2S were put on production in May-14. Innovative approach and new technology induction such as Acid-frac, Hydro-frac and suitable Solvent jobs were taken up to enhance oil production from the underperforming fields in B-193 cluster. the cluster achieved its peak oil production rate of ~14500 bopd in Jan-17. A new 12” X 34.6 km piggable pipeline from B-193 to BCPA-3 has been added in May-2020.
              </p>
              <p className="leading-relaxed text-sm md:text-base">
                Panna Mukta Takeover Project was successfully completed on time wherein ONGC took over the operations of the platform and fields seamlessly from the erstwhile partners M/s BGEPIL and M/s RIL on midnight of 21st December 2019 as scheduled. Presently Panna-Mukta field is producing around 8200 BOPD of oil and 2.30 MMSCMD of Gas with 50 producing wells. Asset is on the way for further sustaining the production in this Brown field with side-tracking high water cut wells to shallow locales with better oil saturations. Transition from using tankers to evacuating through pipelines to BCPA-3 has significantly improved operational efficiency due to evacuation disturbance in rough weather and saved the recurring day costs.
              </p>

              <div className="w-full rounded-2xl overflow-hidden border border-white/10">
                <img src="/asset-images/8.jpg" alt="Sample Image 8" className="w-full h-auto max-h-[400px] object-cover" />
              </div>

              <h4 className="text-2xl font-bold text-white always-white pt-4">Upcoming Projects/Activities</h4>
              <p className="leading-relaxed text-sm md:text-base">
                The Bassein & Satellite Asset of ONGC is on the path of continuous growth with aggressive monetization of marginal fields in western offshore. The Asset is now looking forward to upcoming Projects like Daman Upside Development, MB-OSN/2005/1 block, development of 4 contract area of DSF-II fields, development of SD-4 discoveries, development of BS-17 field, Additional development of North Tapti field, Mukta field development (Phase-V), Additional development of southern part of Bassein field, NBP 5th Phase Development, development of Pukhraj (ST-6) field, to deliver additional Oil and Gas to meet the nation’s increasing hydro carbon demands. With an investment of around ₹33,000 crore over the next 4-5 years, these projects aim to add approximately 60 million metric tonnes of oil equivalent (MMToe) to production. This ambitious plan is set to significantly contribute to meeting the nation's growing hydrocarbon demands and enhancing energy security.
              </p>

              <h4 className="text-2xl font-bold text-white always-white pt-4">Recent Performance Highlights:</h4>
              <ul className="list-disc pl-6 space-y-2 text-sm md:text-base">
                <li>The Commissioning of NTP-2 to NTP-1 sub-sea well fluid line under PRP-VII despite highly adverse bathymetric conditions, disturbing Tapti shallow waters, sand related challenges and resumption of gas production of 0.43 MMSCMD after nearly five and a half years.</li>
                <li>Successful monetization of recent exploratory success of well C_22#7 in the shortest possible time. The well is currently producing 0.17 MMSCMD.</li>
                <li>Leveraging advanced technology and learnings from analogous JV fields, Open hole gravel pack (OHGP) has been implemented to enhance integrity and optimize production from Tapti-Daman Field, where sand production is a concern. By mitigating pressure loss against completion, this technique ensures longer well life and improved output. Two wells successfully completed with OHGP completion are now producing cumulatively 0.55 MMSCMD of gas. This success sets the stage for further improving the completion of other Tapti wells in the future.</li>
                <li>The Panna-Mukta field, taken over from the JV in December 2019, faced challenges in well intervention due to the large number of wells completed with unitized wellheads. However, through sincere efforts, the Asset quickly put through a tender to operate and change the unitized wellheads for future interventions. One well has already been taken for side-tracking, and four more wells are lined up for the upcoming monsoon season. This will immensely help in sustaining production and overcoming various mature field challenges.</li>
                <li>Flare Gas Recovery System at NBP - Installation of LP compressor at NBP FPSO: LP compressor was installed in NBP-FPSO and started on 07.12.2024. This has led to less flaring to the tune of 10,000 SCMD and almost nil HSD consumption at NBP field which was around 9.5 KL earlier.</li>
                <li>10 Major critical equipment (6 nos. of GG, 3 nos. of PGC and 1 no. of alternator overhauled/replaced in FY 24-25.</li>
                <li>Reduction in flaring and internal consumption of gas (9M 23-24 vs 9M 24-25): 3.2 % reduction in flaring (from 19.02 MMSCM to 18.42 MMSCM) and 7.5 % reduction in internal consumption (from 398.08 MMSCM to 368.22 MMSCM).</li>
              </ul>

              <h4 className="text-2xl font-bold text-white always-white pt-4">Awards & Recognition</h4>
              <ul className="list-disc pl-6 space-y-2 text-sm md:text-base pb-8">
                <li>5 offshore platforms of B&S Asset (BPA, BPB, Panna, B-193 and Tapti) have been awarded with prestigious British Safety Council’s International Safety Award 2024.</li>
                <li>B&S Asset has been awarded the best performance environment award 2024 in offshore category.</li>
                <li>The B&S Asset has been recognized for its exemplary performance among the Asset/Blocks of India by the Directorate General of Hydrocarbons (DGH).</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      
      {isContactModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                Contact Information
              </h3>
              <button onClick={() => setIsContactModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 text-slate-300 space-y-6">
              <p className="text-sm md:text-base leading-relaxed text-center">
                For Uploading any Contents on this Portal and Suggestions Please Contact
              </p>
              
              <div className="h-px w-full bg-white/10 my-4"></div>

              <p className="text-sm md:text-base leading-relaxed text-center">
                For any Technical Issue regarding this Portal Please Contact
              </p>

              <div className="text-center space-y-1 bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="font-bold text-white always-white">Mr. Neeraj Kumar</p>
                <p className="text-slate-400">Programming Officer</p>
                <p className="text-blue-400 hover:text-blue-300 transition-colors">
                  <a href="mailto:Kumar4_Neeraj@ongc.co.in">Kumar4_Neeraj@ongc.co.in</a>
                </p>
                <p className="text-slate-300">9410396692</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-md rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                Admin Login
              </h3>
              <button onClick={() => setIsLoginModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              {loginError && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-xl">
                  {loginError}
                </div>
              )}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 block">CPF Number</label>
                <input 
                  type="text" 
                  value={cpfInput}
                  onChange={(e) => setCpfInput(e.target.value)}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="Enter CPF"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 block">Password</label>
                <input 
                  type="password" 
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="Enter Password"
                />
              </div>
              <button 
                onClick={async () => {
                  if (cpfInput && passwordInput) {
                    try {
                      const res = await api.login(cpfInput, passwordInput);
                      if (res.token) {
                        setAdminUser({ name: res.username || 'Admin User', cpf: cpfInput });
                        setIsLoginModalOpen(false);
                        setCpfInput('');
                        setPasswordInput('');
                        setLoginError('');
                      } else {
                        setLoginError('Invalid response from server.');
                      }
                    } catch (err: any) {
                      setLoginError(err.response?.data?.error || 'Invalid credentials or server error.');
                    }
                  } else {
                    setLoginError('Please enter valid credentials.');
                  }
                }}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 rounded-xl transition-colors shadow-lg mt-4"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}

      {isMonthlyReportModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col animate-in slide-in-from-top-4 duration-300">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
                Asset Monthly Reports
              </h3>
              <button onClick={() => setIsMonthlyReportModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 text-slate-300 space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {monthlyReports.length > 0 ? monthlyReports.map((report: any, i: number) => (
                <div key={i} onClick={() => report.file_upload && window.open(`${backendUrl}${report.file_upload}`, '_blank')} className="bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/10 cursor-pointer transition-colors flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span className="text-sm md:text-base font-medium">{report.details || 'Monthly Report'}</span>
                </div>
              )) : <div className="text-slate-500 p-4 text-center">No Monthly Reports available</div>}
            </div>
          </div>
        </div>
      )}
      {activeUploadTask && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-md rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col animate-in slide-in-from-bottom-4 duration-300">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                <Database className="w-5 h-5 text-cyan-400" />
                {activeUploadTask}
              </h3>
              <button onClick={() => setActiveUploadTask(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            {(() => {
              const task = activeUploadTask;
              
              const InputField = ({ name, label, placeholder, type="text", isTextarea=false, required=true }: any) => {
                return (
                  <div className="space-y-1.5 text-left">
                    <label className="block text-sm font-semibold text-slate-300">
                      {label}{required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {isTextarea ? (
                      <textarea name={name} required={required} placeholder={placeholder} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors min-h-[100px]" />
                    ) : (
                      <input name={name} required={required} type={type} placeholder={placeholder} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors" />
                    )}
                  </div>
                );
              }
              
              const FileInput = ({ name, title, label, multiple=false, accept, required=true }: any) => (
                <div className="space-y-1.5 text-left">
                  <label className="block text-sm font-semibold text-slate-300">
                    {title}{required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  <label className="relative block border-2 border-dashed border-white/20 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-colors cursor-pointer group text-center w-full">
                    <FolderOpen className="w-6 h-6 text-slate-400 group-hover:text-cyan-400 transition-colors mb-2" />
                    <span className="text-sm font-medium">{label}</span>
                    <input name={name} required={required} type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" multiple={multiple} accept={accept} />
                  </label>
                </div>
              );

              return (
                <form 
                  className="p-8 space-y-5"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!task) return;
                    try {
                      if (task === 'Delete') {
                        alert('Delete functionality from this menu requires a specific module context. Delete skipped.');
                      } else {
                        const formData = new FormData(e.currentTarget);
                        await api.submitForm(task, formData);
                        alert(`Successfully uploaded data for ${task}!`);
                        setRefreshKey(prev => prev + 1);
                        setActiveUploadTask(null);
                      }
                    } catch (error) {
                      console.error('Upload failed:', error);
                      alert('Failed to submit data. Please try again.');
                    }
                  }}
                >
                  {task === 'Upload Images of ED' && (
                    <>
                      <FileInput name="photograph" title="Select image:" label="Click to upload image" accept="image/*" />
                      <InputField name="details" label="Details:" placeholder="Enter details..." isTextarea />
                    </>
                  )}
                  {task === 'UPLOAD SENIOR OFFICIALS IMAGES' && (
                    <>
                      <FileInput name="photograph" title="Select image:" label="Click to upload image" accept="image/*" />
                      <InputField name="designation" label="Post:" placeholder="Enter post..." />
                      <InputField name="details" label="Details:" placeholder="Enter details..." isTextarea />
                    </>
                  )}
                  {task === 'Upload Sliding Images' && (
                    <>
                      <FileInput name="banner_image" title="Select image:" label="Click to upload image" accept="image/*" />
                      <FileInput name="pdf_file" required={false} title="Select PDF (Optional):" label="Click to upload PDF" accept=".pdf" />
                      <InputField name="details" label="Details:" placeholder="Enter details..." isTextarea />
                    </>
                  )}
                  {task === 'Upload Gallery Images' && (
                    <>
                      <FileInput name="image_path" title="Select images:" label="Click to upload multiple images" multiple accept="image/*" />
                      <InputField name="details" label="Details:" placeholder="Enter details..." isTextarea />
                    </>
                  )}
                  {task === 'Upload Technical Sessions' && (
                    <>
                      <InputField name="session_title" label="Session Title:" placeholder="Enter session title..." />
                      <InputField name="speaker_name" label="Speaker Name:" placeholder="Enter speaker name..." />
                      <FileInput name="presentation_file" title="Select session image:" label="Click to upload image" accept="image/*" />
                      <FileInput name="pdf_file" required={false} title="Select session PDF (Optional):" label="Click to upload PDF" accept=".pdf" />
                      <InputField name="session_details" label="Session Details:" placeholder="Enter session details..." isTextarea />
                    </>
                  )}
                  {task === 'Delete' && (
                    <InputField name="id" label="Item ID:" placeholder="Enter ID to delete..." />
                  )}
                  {(!['Upload Images of ED', 'UPLOAD SENIOR OFFICIALS IMAGES', 'Upload Sliding Images', 'Upload Gallery Images', 'Upload Technical Sessions', 'Delete'].includes(task)) && (
                    <>
                      <FileInput name="file_upload" title="Select file:" label="Click to upload file" />
                      <InputField name="details" label="Details:" placeholder="Enter details..." isTextarea />
                    </>
                  )}

                  <button 
                    type="submit"
                    className={`w-full text-white font-bold py-3 rounded-xl transition-colors shadow-lg mt-6 ${task === 'Delete' ? 'bg-red-500 hover:bg-red-600' : 'bg-cyan-500 hover:bg-cyan-600'}`}
                  >
                    {task === 'Delete' ? 'Delete' : 'Upload'}
                  </button>
                </form>
              );
            })()}
          </div>
        </div>
      )}

      {isDoLettersModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col animate-in slide-in-from-top-4 duration-300">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                <FileText className="w-5 h-5 text-amber-400" />
                DO Letters
              </h3>
              <button onClick={() => setIsDoLettersModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 text-slate-300 space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {doLetters.length > 0 ? doLetters.map((report: any, i: number) => (
                <div key={i} onClick={() => report.file_upload && window.open(`${backendUrl}${report.file_upload}`, '_blank')} className="bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/10 cursor-pointer transition-colors flex items-center gap-3">
                  <FileText className="w-5 h-5 text-amber-400" />
                  <span className="text-sm md:text-base font-medium">{report.details || 'DO Letter'}</span>
                </div>
              )) : <div className="text-slate-500 p-4 text-center">No DO Letters available</div>}
            </div>
          </div>
        </div>
      )}

      {isAnnualReportModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col animate-in slide-in-from-top-4 duration-300">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 always-white">
                <BookOpen className="w-5 h-5 text-fuchsia-400" />
                Annual Reports
              </h3>
              <button onClick={() => setIsAnnualReportModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 text-slate-300 space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {annualReports.length > 0 ? annualReports.map((report: any, i: number) => (
                <div key={i} onClick={() => report.file_upload && window.open(`${backendUrl}${report.file_upload}`, '_blank')} className="bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/10 cursor-pointer transition-colors flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-fuchsia-400" />
                  <span className="text-sm md:text-base font-medium">{report.details || 'Annual Report'}</span>
                </div>
              )) : <div className="text-slate-500 p-4 text-center">No Annual Reports available</div>}
            </div>
          </div>
        </div>
      )}

      {isReportsAndManualsModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-16 bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0a1930] light-theme-modal w-full max-w-6xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col animate-in slide-in-from-top-4 duration-300 max-h-[85vh]">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2 always-white">
                  <FileSpreadsheet className="w-6 h-6 text-indigo-400" />
                  Reports and Manuals
                </h3>
                <p className="text-slate-400 text-sm mt-1">All official documents, manuals and reference files</p>
              </div>
              <button onClick={() => setIsReportsAndManualsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 border-b border-white/10 bg-black/20">
              <input 
                type="text" 
                placeholder="Search documents..." 
                value={reportsSearchQuery}
                onChange={(e) => setReportsSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div className="p-0 overflow-y-auto custom-scrollbar bg-black/10">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-white/5 text-xs uppercase text-slate-400 border-b border-white/10 sticky top-0 z-10 backdrop-blur-md">
                  <tr>
                    <th className="px-6 py-4 font-semibold">#</th>
                    <th className="px-6 py-4 font-semibold">Document Name</th>
                    <th className="px-6 py-4 font-semibold">Category</th>
                    <th className="px-6 py-4 font-semibold">File Type</th>
                    <th className="px-6 py-4 font-semibold">Size</th>
                    <th className="px-6 py-4 font-semibold">Date Added</th>
                    <th className="px-6 py-4 font-semibold">Last Revised</th>
                    <th className="px-6 py-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {reportsAndManuals.filter(doc => (doc.details || '').toLowerCase().includes(reportsSearchQuery.toLowerCase()) || (doc.category || '').toLowerCase().includes(reportsSearchQuery.toLowerCase())).map((doc: any, idx: number) => {
                    const ext = doc.file_upload ? doc.file_upload.split('.').pop().toUpperCase() : 'N/A';
                    return (
                    <tr key={doc.id || idx} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4 font-medium text-slate-400">{idx + 1}</td>
                      <td className="px-6 py-4 font-semibold text-white group-hover:text-cyan-400 transition-colors">{doc.details || 'Document'}</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-white/10 rounded-md text-xs">{doc.category || 'Report'}</span></td>
                      <td className="px-6 py-4 font-medium text-indigo-300">{ext}</td>
                      <td className="px-6 py-4 text-slate-400">---</td>
                      <td className="px-6 py-4 text-slate-400">{doc.created_at ? new Date(doc.created_at).toLocaleDateString() : '---'}</td>
                      <td className="px-6 py-4 text-slate-400">---</td>
                      <td className="px-6 py-4">
                        <button onClick={() => doc.file_upload && window.open(`${backendUrl}${doc.file_upload}`, '_blank')} className="px-4 py-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500 hover:text-white rounded-lg transition-all text-xs font-bold uppercase tracking-wide">
                          Download
                        </button>
                      </td>
                    </tr>
                    );
                  })}
                  {reportsAndManuals.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-6 py-8 text-center text-slate-500">No reports or manuals available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



function NavItem({ label }: { label: string }) {
  return (
    <button className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-2xl transition-colors duration-200 text-slate-100">
      {label}
    </button>
  );
}

function DropdownNav({
  label,
  items,
}: {
  label: string;
  items: (string | { label: string, url?: string, subItems?: string[] })[];
}) {
  return (
    <div className="relative group">
      <button
        className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-2xl transition-colors duration-200 flex items-center gap-1 text-slate-100"
      >
        {label}
        <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-180" />
      </button>
      <div className="absolute top-full right-0 mt-2 w-64 bg-[#0a1930]/90 backdrop-blur-[18px] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/20 py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        {items.map((item, index) => {
          const isObj = typeof item !== 'string';
          const itemLabel = isObj ? item.label : item;
          const itemUrl = isObj && item.url ? item.url : '#';
          const subItems = isObj && item.subItems ? item.subItems : null;
          
          if (subItems) {
            return (
              <div key={index} className="relative group/sub w-full">
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors text-slate-200 hover:text-white flex items-center justify-between">
                  {itemLabel}
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover/sub:text-white" />
                </button>
                <div className="absolute top-0 left-full ml-2 w-56 bg-[#0a1930]/90 backdrop-blur-[18px] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/20 py-2 z-50 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300 transform translate-x-2 group-hover/sub:translate-x-0">
                  {subItems.map((sub, idx) => (
                    <button key={idx} className="w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors text-slate-200 hover:text-white">
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            );
          }

          if (isObj && itemUrl !== '#') {
            return (
              <a
                key={index}
                href={itemUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors text-slate-200 hover:text-white"
              >
                {itemLabel}
              </a>
            );
          }
          return (
            <button
              key={index}
              className="w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors text-slate-200 hover:text-white"
            >
              {itemLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FieldCard({ name, oil, gas, cond, water, colorClass }: { name: string, oil: string, gas: string, cond: string, water: string, colorClass?: string }) {
  return (
    <div className={`transition-colors rounded-2xl p-4 border flex flex-col items-center justify-center group hover:-translate-y-1 transform duration-300 aspect-square shadow-sm ${colorClass || 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
      <p className="font-bold mb-3 text-center text-base text-slate-100">{name}</p>
      <div className="grid grid-cols-2 gap-3 w-full">
        <div className="flex flex-col items-center w-full">
          <span className="text-slate-300 text-[10px] font-semibold uppercase tracking-wider">Oil</span> <span className="font-bold text-slate-100 text-sm mt-0.5">{oil}</span>
        </div>
        <div className="flex flex-col items-center w-full">
          <span className="text-slate-300 text-[10px] font-semibold uppercase tracking-wider">Gas</span> <span className="font-bold text-slate-100 text-sm mt-0.5">{gas}</span>
        </div>
        <div className="flex flex-col items-center w-full">
          <span className="text-slate-300 text-[10px] font-semibold uppercase tracking-wider">Cond</span> <span className="font-bold text-slate-100 text-sm mt-0.5">{cond}</span>
        </div>
        <div className="flex flex-col items-center w-full">
          <span className="text-slate-300 text-[10px] font-semibold uppercase tracking-wider">Water</span> <span className="font-bold text-slate-100 text-sm mt-0.5">{water}</span>
        </div>
      </div>
    </div>
  );
}

function InfoButton({ icon, label, colorClass, onClick }: { icon: React.ReactNode; label: string; colorClass?: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 group hover:translate-x-1 ${colorClass || 'bg-transparent hover:bg-white/10'}`}>
      <div className="p-1 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors shadow-sm scale-90">{icon}</div>
      <span className="text-[11px] font-bold text-slate-300 group-hover:text-white transition-colors duration-200 flex-1 text-left">{label}</span>
      <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-white transition-colors duration-200" />
    </button>
  );
}

function QuickButton({ icon, label, colorClass, onClick }: { icon: React.ReactNode; label: string; colorClass?: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center gap-2 p-4 border rounded-2xl transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg ${colorClass || 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
      <div className="p-3 rounded-full bg-black/20 group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-xs font-semibold text-center text-slate-300 group-hover:text-white transition-colors duration-200">{label}</span>
    </button>
  );
}
