const fs = require('fs');

let appPath = 'src/app/App.tsx';
let content = fs.readFileSync(appPath, 'utf8');

// 1. Update DropdownNav definition
const oldDropdownDef = `function DropdownNav({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  return (
    <div className="relative group">
      <button
        className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-2xl transition-colors duration-200 flex items-center gap-1 text-slate-100"
      >
        {label}
        <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-180" />
      </button>
      <div className="absolute top-full right-0 mt-2 w-48 bg-[#0a1930]/90 backdrop-blur-[18px] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/20 overflow-hidden py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        {items.map((item, index) => (
          <button
            key={index}
            className="w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors text-slate-200 hover:text-white"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}`;

const newDropdownDef = `function DropdownNav({
  label,
  items,
}: {
  label: string;
  items: (string | { label: string, url: string })[];
}) {
  return (
    <div className="relative group">
      <button
        className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-2xl transition-colors duration-200 flex items-center gap-1 text-slate-100"
      >
        {label}
        <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-180" />
      </button>
      <div className="absolute top-full right-0 mt-2 w-64 bg-[#0a1930]/90 backdrop-blur-[18px] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/20 overflow-hidden py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        {items.map((item, index) => {
          const isObj = typeof item !== 'string';
          const itemLabel = isObj ? item.label : item;
          const itemUrl = isObj ? item.url : '#';
          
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
}`;

content = content.replace(oldDropdownDef, newDropdownDef);

// 2. Update Important Links usage
const oldImportantLinks = `<DropdownNav
              label="Important Links"
              items={['Company Portal', 'Safety Guidelines', 'Policies', 'Downloads']}
            />`;

const newImportantLinks = `<DropdownNav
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
            />`;

content = content.replace(oldImportantLinks, newImportantLinks);

fs.writeFileSync(appPath, content, 'utf8');
console.log('Update complete');
