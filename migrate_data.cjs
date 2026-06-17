const fs = require('fs');

try {
    const content = fs.readFileSync(String.raw`C:\Users\dell\Downloads\Front End Interface Design (4) - Copy\src\app\App.tsx`, 'utf-8');

    const stateBlock = `  const backendUrl = 'http://localhost:5000';

  const [edManagerInfo, setEdManagerInfo] = useState({ name: 'Sh. Neeraj Lal', designation: 'ED-Asset Manager', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format' });
  
  const [slides, setSlides] = useState([
    'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&h=600&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200&h=600&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1200&h=600&fit=crop&auto=format',
  ]);

  const [seniorOfficers, setSeniorOfficers] = useState([
    { name: 'Sh. Rajesh Kumar', designation: 'GM Operations', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=400&fit=crop&auto=format' },
    { name: 'Sh. Priya Singh', designation: 'DGM Engineering', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop&auto=format' },
    { name: 'Sh. Anil Sharma', designation: 'Manager Production', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop&auto=format' },
    { name: 'Sh. Meera Patel', designation: 'Chief Safety Officer', img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300&h=400&fit=crop&auto=format' },
  ]);

  const [technicalSessions, setTechnicalSessions] = useState([
    'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=600&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&h=400&fit=crop&auto=format',
  ]);

  const [galleryImages, setGalleryImages] = useState([
    'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1541516160071-4bb0c5af65ba?w=400&h=300&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=400&h=300&fit=crop&auto=format',
  ]);

  const [birthdays, setBirthdays] = useState([
    { name: 'Sh. Rahul Verma', designation: 'Senior Engineer' },
    { name: 'Ms. Anjali Desai', designation: 'Technical Officer' },
    { name: 'Sh. Vikram Singh', designation: 'Production Manager' },
  ]);

  const [superannuations, setSuperannuations] = useState([
    { name: 'Sh. K.P. Sharma', designation: 'Chief Engineer', date: 'May 15, 2026' },
    { name: 'Sh. R.N. Reddy', designation: 'Senior GM', date: 'May 28, 2026' },
  ]);

  const [internalOrders, setInternalOrders] = useState([
    { title: 'Safety Protocol Update 2026', date: '2026-05-20', type: 'PDF', fileUrl: '' },
    { title: 'Quarterly Performance Report Q1', date: '2026-05-15', type: 'XLSX', fileUrl: '' },
    { title: 'New Equipment Guidelines', date: '2026-05-10', type: 'PDF', fileUrl: '' },
    { title: 'Production Target Revision', date: '2026-05-05', type: 'DOCX', fileUrl: '' },
    { title: 'Environmental Compliance Report', date: '2026-04-28', type: 'PDF', fileUrl: '' },
  ]);

  const [announcements, setAnnouncements] = useState([
    'Welcome to Bassein & Satellite Asset',
    'Monthly Production Plan',
    'Message from ED-Asset Manager, B&S Asset',
  ]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const fetchSafe = async (endpoint) => {
          try { return await api.get(endpoint); } catch { return null; }
        };

        const [edRes, officersRes, techRes, galleryRes, ordersRes, slidesRes] = await Promise.all([
          fetchSafe('/modules/Upload%20Images%20of%20ED'),
          fetchSafe('/modules/UPLOAD%20SENIOR%20OFFICIALS%20IMAGES'),
          fetchSafe('/modules/Upload%20Technical%20Sessions'),
          fetchSafe('/modules/Upload%20Gallery%20Images'),
          fetchSafe('/modules/Upload%20Internal%20Orders'),
          fetchSafe('/modules/Upload%20Sliding%20Images')
        ]);

        if (edRes && edRes.length > 0) {
          const latestED = edRes[0];
          setEdManagerInfo({
            name: latestED.name || 'Sh. Neeraj Lal',
            designation: latestED.designation || 'ED-Asset Manager',
            img: latestED.photograph ? \`\${backendUrl}\${latestED.photograph}\` : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format'
          });
        }
        
        if (officersRes && officersRes.length > 0) {
          setSeniorOfficers(officersRes.map(o => ({
            name: o.name,
            designation: o.designation,
            img: o.photograph ? \`\${backendUrl}\${o.photograph}\` : 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=400&fit=crop&auto=format'
          })));
        }

        if (techRes && techRes.length > 0) {
          setTechnicalSessions(techRes.map(t => t.presentation_file ? \`\${backendUrl}\${t.presentation_file}\` : 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=600&h=400&fit=crop&auto=format'));
        }

        if (galleryRes && galleryRes.length > 0) {
          setGalleryImages(galleryRes.map(g => g.image_path ? \`\${backendUrl}\${g.image_path}\` : 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop&auto=format'));
        }

        if (ordersRes && ordersRes.length > 0) {
          setInternalOrders(ordersRes.map(o => {
            const ext = o.file_upload ? o.file_upload.split('.').pop().toUpperCase() : 'PDF';
            return {
              title: o.order_title,
              date: o.order_date ? new Date(o.order_date).toISOString().split('T')[0] : '',
              type: ext,
              fileUrl: o.file_upload ? \`\${backendUrl}\${o.file_upload}\` : ''
            };
          }));
        }

        if (slidesRes && slidesRes.length > 0) {
          setSlides(slidesRes.map(s => s.banner_image ? \`\${backendUrl}\${s.banner_image}\` : 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&h=600&fit=crop&auto=format'));
        }

      } catch (err) {
        console.error("Error fetching dynamic data:", err);
      }
    };
    fetchDashboardData();
  }, []);
`;
    
    const startStr = "  const slides = [";
    const endStr = "  useEffect(() => {";
    
    const idxStart = content.indexOf(startStr);
    const idxEnd = content.indexOf(endStr, idxStart + 1);
    
    if (idxStart !== -1 && idxEnd !== -1) {
        const newContent = content.substring(0, idxStart) + stateBlock + "\n" + content.substring(idxEnd);
        fs.writeFileSync(String.raw`C:\Users\dell\Downloads\Front End Interface Design (4) - Copy\src\app\App.tsx`, newContent, 'utf-8');
        console.log("Success: Replaced state declarations");
    } else {
        console.log("Failed to find boundaries");
    }
} catch (e) {
    console.log("Error:", e);
}
