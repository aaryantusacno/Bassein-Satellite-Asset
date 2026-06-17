const fs = require('fs');

let appPath = 'src/app/App.tsx';
let content = fs.readFileSync(appPath, 'utf8');

// 1. Add state variable
content = content.replace(
  'const [activeUpdateForm, setActiveUpdateForm] = useState<string | null>(null);',
  `const [activeUpdateForm, setActiveUpdateForm] = useState<string | null>(null);\n  const [isAssetInfoModalOpen, setIsAssetInfoModalOpen] = useState(false);`
);

// 2. Add InfoButton onClick prop support
content = content.replace(
  'function InfoButton({ icon, label, colorClass }: { icon: React.ReactNode; label: string; colorClass?: string }) {',
  'function InfoButton({ icon, label, colorClass, onClick }: { icon: React.ReactNode; label: string; colorClass?: string; onClick?: () => void }) {'
);

content = content.replace(
  '<button className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 group hover:translate-x-1 ${colorClass || \'bg-transparent hover:bg-white/10\'}`}>',
  '<button onClick={onClick} className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 group hover:translate-x-1 ${colorClass || \'bg-transparent hover:bg-white/10\'}`}>'
);

// 3. Add onClick to the Asset Information button
content = content.replace(
  '<InfoButton icon={<Database className="w-4 h-4 text-blue-400" />} label="Asset Information" colorClass="bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20" />',
  '<InfoButton onClick={() => setIsAssetInfoModalOpen(true)} icon={<Database className="w-4 h-4 text-blue-400" />} label="Asset Information" colorClass="bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20" />'
);

// 4. Add the Modal JSX right after the login modal
const modalJSX = `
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
                <img src="/asset-images/1.jpg" alt="Sample Image 6" className="w-full h-auto max-h-[400px] object-cover" />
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
                <img src="/asset-images/2.jpg" alt="Sample Image 7" className="w-full h-auto max-h-[400px] object-cover" />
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
                <img src="/asset-images/3.jpg" alt="Sample Image 8" className="w-full h-auto max-h-[400px] object-cover" />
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
`;

content = content.replace(
  '{isLoginModalOpen && (',
  modalJSX + '\n      {isLoginModalOpen && ('
);

fs.writeFileSync(appPath, content, 'utf8');
console.log('Update complete');
