const fs = require('fs');
let appTsx = fs.readFileSync('src/app/App.tsx', 'utf8');

const target = `useEffect(() => {\\n    const fetchDashboardData = async () => {\\n      try {\\n        const fetchSafe = async (endpoint: string) => {\\n          try { return await api.get(endpoint); } catch { return null; }\\n        };\\n\\n        const [edRes, officersRes, techRes, galleryRes, ordersRes, slidesRes] = await Promise.all([`;

appTsx = appTsx.replace(/useEffect\(\(\) => \{\\n    const fetchDashboardData = async \(\) => \{\\n      try \{\\n        const fetchSafe = async \(endpoint: string\) => \{\\n          try \{ return await api\.get\(endpoint\); \} catch \{ return null; \}\\n        \};\\n\\n        const \[edRes, officersRes, techRes, galleryRes, ordersRes, slidesRes\] = await Promise\.all\(\[/, `useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const fetchSafe = async (endpoint: string) => {
          try { return await api.get(endpoint); } catch { return null; }
        };

        const [edRes, officersRes, techRes, galleryRes, ordersRes, slidesRes] = await Promise.all([`);

fs.writeFileSync('src/app/App.tsx', appTsx);
