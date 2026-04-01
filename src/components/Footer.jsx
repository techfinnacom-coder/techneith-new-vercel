"use client";

import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();

  return (
    <footer id="contacts" className="flex flex-col items-center relative justify-center w-full mt-6 rounded-lg">
      <div className="pt-20 pb-2">
        <div className="w-full flex flex-col items-center justify-center gap-5 mb-5 sm:px-24 md:px-32 lg:px-48 xl:px-64">
          <h3 className="text-center text-gray-700">
            Want to book a personal advice session. Contact with our experts with your project custom requirement.
          </h3>

          <div className="flex flex-col justify-start items-start w-3/5 mt-12 pb-12 border-b-2">
            <div className="py-6">
              <h2 className="text-center text-3xl font-bold text-[#1a3454]">Reach Out to Us</h2>
            </div>
            <div className="pb-6">
              <h3 className="text-xl">Email:</h3>
              <a className="pl-4 text-lg text-[#0d90bc] mt-4" href="mailto:info@techneith.com">
                info@techneith.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col py-8 pb-2 gap-5 items-center px-5 xl:px-5 lg:px-10 md:px-20 sm:px-14 relative h-full w-full max-w-inner-content">
        <div className="flex flex-col w-full py-6 pb-8">
          <nav className="grid grid-cols-2 sm:grid-cols-4 gap-x-12 py-2 my-2">

            {/* Logo & Info */}
            <div className="flex flex-col justify-center">
              <div onClick={() => router.push("/")} className="cursor-pointer">
                <svg viewBox="0 0 1712 316">
                  <path
                    d="M439.568 133.714V207.146C439.568 212.261 440.755 216.005 443.13 218.38C445.687 220.572 449.889 221.668 455.734 221.668H473.544V254H449.432C417.1 254 400.934 238.291 400.934 206.872V133.714H382.85V102.204H400.934V64.666H439.568V102.204H473.544V133.714H439.568ZM642.245 174.814C642.245 180.294 641.879 185.226 641.149 189.61H530.179C531.092 200.57 534.928 209.155 541.687 215.366C548.445 221.577 556.757 224.682 566.621 224.682C580.869 224.682 591.007 218.563 597.035 206.324H638.409C634.025 220.937 625.622 232.993 613.201 242.492C600.779 251.808 585.527 256.466 567.443 256.466C552.829 256.466 539.677 253.269 527.987 246.876C516.479 240.3 507.437 231.075 500.861 219.202C494.467 207.329 491.271 193.629 491.271 178.102C491.271 162.393 494.467 148.601 500.861 136.728C507.254 124.855 516.205 115.721 527.713 109.328C539.221 102.935 552.464 99.738 567.443 99.738C581.873 99.738 594.751 102.843 606.077 109.054C617.585 115.265 626.444 124.124 632.655 135.632C639.048 146.957 642.245 160.018 642.245 174.814ZM602.515 163.854C602.332 153.99 598.77 146.135 591.829 140.29C584.887 134.262 576.393 131.248 566.347 131.248C556.848 131.248 548.811 134.171 542.235 140.016C535.841 145.679 531.914 153.625 530.453 163.854H602.515ZM660.38 178.102C660.38 162.393 663.577 148.693 669.97 137.002C676.363 125.129 685.223 115.995 696.548 109.602C707.873 103.026 720.843 99.738 735.456 99.738C754.271 99.738 769.797 104.487 782.036 113.986C794.457 123.302 802.769 136.454 806.97 153.442H765.596C763.404 146.866 759.659 141.751 754.362 138.098C749.247 134.262 742.854 132.344 735.182 132.344C724.222 132.344 715.545 136.363 709.152 144.4C702.759 152.255 699.562 163.489 699.562 178.102C699.562 192.533 702.759 203.767 709.152 211.804C715.545 219.659 724.222 223.586 735.182 223.586C750.709 223.586 760.847 216.645 765.596 202.762H806.97C802.769 219.202 794.457 232.263 782.036 241.944C769.615 251.625 754.088 256.466 735.456 256.466C720.843 256.466 707.873 253.269 696.548 246.876C685.223 240.3 676.363 231.167 669.97 219.476C663.577 207.603 660.38 193.811 660.38 178.102ZM920.56 100.012C932.068 100.012 942.297 102.569 951.248 107.684C960.199 112.616 967.14 120.014 972.072 129.878C977.187 139.559 979.744 151.25 979.744 164.95V254H941.384V170.156C941.384 158.1 938.37 148.875 932.342 142.482C926.314 135.906 918.094 132.618 907.682 132.618C897.087 132.618 888.685 135.906 882.474 142.482C876.446 148.875 873.432 158.1 873.432 170.156V254H835.072V51.24H873.432V121.11C878.364 114.534 884.94 109.419 893.16 105.766C901.38 101.93 910.513 100.012 920.56 100.012ZM1100.34 100.012C1118.42 100.012 1133.04 105.766 1144.18 117.274C1155.32 128.599 1160.89 144.491 1160.89 164.95V254H1122.53V170.156C1122.53 158.1 1119.52 148.875 1113.49 142.482C1107.46 135.906 1099.24 132.618 1088.83 132.618C1078.24 132.618 1069.84 135.906 1063.62 142.482C1057.6 148.875 1054.58 158.1 1054.58 170.156V254H1016.22V102.204H1054.58V121.11C1059.7 114.534 1066.18 109.419 1074.04 105.766C1082.07 101.93 1090.84 100.012 1100.34 100.012ZM1338.48 174.814C1338.48 180.294 1338.12 185.226 1337.39 189.61H1226.42C1227.33 200.57 1231.17 209.155 1237.92 215.366C1244.68 221.577 1252.99 224.682 1262.86 224.682C1277.11 224.682 1287.24 218.563 1293.27 206.324H1334.65C1330.26 220.937 1321.86 232.993 1309.44 242.492C1297.02 251.808 1281.76 256.466 1263.68 256.466C1249.07 256.466 1235.92 253.269 1224.22 246.876C1212.72 240.3 1203.67 231.075 1197.1 219.202C1190.71 207.329 1187.51 193.629 1187.51 178.102C1187.51 162.393 1190.71 148.601 1197.1 136.728C1203.49 124.855 1212.44 115.721 1223.95 109.328C1235.46 102.935 1248.7 99.738 1263.68 99.738C1278.11 99.738 1290.99 102.843 1302.31 109.054C1313.82 115.265 1322.68 124.124 1328.89 135.632C1335.29 146.957 1338.48 160.018 1338.48 174.814ZM1298.75 163.854C1298.57 153.99 1295.01 146.135 1288.07 140.29C1281.13 134.262 1272.63 131.248 1262.58 131.248C1253.09 131.248 1245.05 134.171 1238.47 140.016C1232.08 145.679 1228.15 153.625 1226.69 163.854H1298.75ZM1385.94 84.12C1379.18 84.12 1373.51 82.0193 1368.95 77.818C1364.56 73.434 1362.37 68.0453 1362.37 61.652C1362.37 55.2587 1364.56 49.9613 1368.95 45.76C1373.51 41.376 1379.18 39.184 1385.94 39.184C1392.69 39.184 1398.27 41.376 1402.65 45.76C1407.22 49.9613 1409.5 55.2587 1409.5 61.652C1409.5 68.0453 1407.22 73.434 1402.65 77.818C1398.27 82.0193 1392.69 84.12 1385.94 84.12ZM1404.84 102.204V254H1366.48V102.204H1404.84ZM1487.4 133.714V207.146C1487.4 212.261 1488.59 216.005 1490.97 218.38C1493.52 220.572 1497.72 221.668 1503.57 221.668H1521.38V254H1497.27C1464.94 254 1448.77 238.291 1448.77 206.872V133.714H1430.69V102.204H1448.77V64.666H1487.4V102.204H1521.38V133.714H1487.4ZM1634.46 100.012C1645.97 100.012 1656.2 102.569 1665.15 107.684C1674.1 112.616 1681.04 120.014 1685.97 129.878C1691.09 139.559 1693.64 151.25 1693.64 164.95V254H1655.28V170.156C1655.28 158.1 1652.27 148.875 1646.24 142.482C1640.21 135.906 1631.99 132.618 1621.58 132.618C1610.99 132.618 1602.58 135.906 1596.37 142.482C1590.34 148.875 1587.33 158.1 1587.33 170.156V254H1548.97V51.24H1587.33V121.11C1592.26 114.534 1598.84 109.419 1607.06 105.766C1615.28 101.93 1624.41 100.012 1634.46 100.012Z"
                    fill="#1B1A1A"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M174 307L0.794922 7H347.205L314.296 64H249.776L265.942 36H110.058L188 171L218.6 118H283.119L174 307Z"
                    fill="#1B1A1A"
                  />
                </svg>
              </div>
              <ul className="flex flex-col justify-center items-center mt-4">
                <li>
                  <p>
                    <span className="font-bold">Location:</span> Toronto, Canada
                  </p>
                </li>
                <li>
                  <span className="font-bold">Contact: </span>info@techneith.com
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="flex flex-col">
              <h2 className="font-semibold text-xl text-[#1a3454] mb-4 uppercase">Services</h2>
              <ul>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/about-us/">Odoo Customization</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/products/odoo-power-bi-direct-connector/">Power BI Dashboards</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/about-us/">Odoo Implementation</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/about-us/">Custom Odoo Modules</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/about-us/">IT Solutions</a>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col">
              <h2 className="font-semibold text-xl text-[#1a3454] mb-4 uppercase">Quick Links</h2>
              <ul>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/products/odoo-power-bi-direct-connector/">Power BI Odoo Direct Connector</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/blogs">Blogs</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/products/">Products</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/about-us/">About Us</a>
                </li>
              </ul>
            </div>

            {/* Popular Links */}
            <div className="flex flex-col">
              <h2 className="font-semibold text-xl text-[#1a3454] mb-4 uppercase">Popular Links</h2>
              <ul>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/blogs/can-we-add-react-in-odoo/">Can we add react in Odoo?</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/blogs/how-to-connect-odoo-with-power-bi/">How to connect odoo with PowerBI?</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/blogs/business-intelligence-for-odoo-erp/">Business Intelligence for Odoo ERP</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/blogs/power-bi-dashboards-for-odoo-data/">PowerBI Dashboards for Odoo Data</a>
                </li>
                <li className="my-2 text-gray-700 listBorder relative pb-2 w-fit">
                  <a href="/blogs/buck-gardner-power-bi-dashboard-case-study/">Buck Gardner PowerBI Dashboard</a>
                </li>
              </ul>
            </div>

          </nav>
        </div>
      </div>

      <div className="w-full h-full -z-10 bottom-0 absolute footer-effect"></div>

      {/* Social Links & Copyright */}
      <div className="w-full pt-4 flex flex-col bg-white justify-center items-center py-2 socialLogin">
        <div className="flex justify-center gap-3">
          <a className="social-button" target="_blank" rel="noopener noreferrer" href="mailto:info@techneith.com" title="Email">
            <svg stroke="dimGray" fill="dimGray" strokeWidth="0" viewBox="0 0 24 24" aria-hidden="true" focusable="false" height="25" width="25" xmlns="http://www.w3.org/2000/svg">
              <path fill="none" d="M0 0h24v24H0V0z" />
              <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z" />
            </svg>
          </a>
          <a className="social-button" target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/techneith" title="Instagram">
            <svg stroke="dimGray" fill="dimGray" strokeWidth="0" version="1.2" baseProfile="tiny" viewBox="0 0 24 24" aria-hidden="true" focusable="false" height="25" width="25" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 3h-12c-1.7 0-3 1.3-3 3v12c0 1.7 1.3 3 3 3h12c1.7 0 3-1.3 3-3v-12c0-1.7-1.3-3-3-3zm-6 6c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3zm3.8-2c0-.7.6-1.2 1.2-1.2s1.2.6 1.2 1.2-.5 1.2-1.2 1.2-1.2-.5-1.2-1.2zm2.2 12h-12c-.6 0-1-.4-1-1v-6h2c0 2.8 2.2 5 5 5s5-2.2 5-5h2v6c0 .6-.4 1-1 1z" />
            </svg>
          </a>
          <a className="social-button" target="_blank" rel="noopener noreferrer" href="https://twitter.com/techneith" title="Twitter">
            <svg stroke="dimGray" fill="dimGray" strokeWidth="0" version="1.2" baseProfile="tiny" viewBox="0 0 24 24" aria-hidden="true" focusable="false" height="25" width="25" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.89 7.012c.808-.496 1.343-1.173 1.605-2.034-.786.417-1.569.703-2.351.861-.703-.756-1.593-1.14-2.66-1.14-1.043 0-1.924.366-2.643 1.078-.715.717-1.076 1.588-1.076 2.605 0 .309.039.585.117.819-3.076-.105-5.622-1.381-7.628-3.837-.34.601-.51 1.213-.51 1.846 0 1.301.549 2.332 1.645 3.089-.625-.053-1.176-.211-1.645-.47 0 .929.273 1.705.82 2.388.549.676 1.254 1.107 2.115 1.291-.312.08-.641.118-.979.118-.312 0-.533-.026-.664-.083.23.757.664 1.371 1.291 1.841.625.472 1.344.721 2.152.743-1.332 1.045-2.855 1.562-4.578 1.562-.422 0-.721-.006-.902-.038 1.697 1.102 3.586 1.649 5.676 1.649 2.139 0 4.029-.542 5.674-1.626 1.645-1.078 2.859-2.408 3.639-3.974.784-1.564 1.172-3.192 1.172-4.892v-.468c.758-.57 1.371-1.212 1.84-1.921-.68.293-1.383.492-2.11.593z" />
            </svg>
          </a>
          <a className="social-button" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/company/techneith/" title="Linkedin">
            <svg stroke="dimGray" fill="dimGray" strokeWidth="0" version="1.2" baseProfile="tiny" viewBox="0 0 24 24" aria-hidden="true" focusable="false" height="25" width="25" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 19h-3v-10h3v10zm11 0h-3v-5.342c0-1.392-.496-2.085-1.479-2.085-.779 0-1.273.388-1.521 1.165v6.262h-3s.04-9 0-10h2.368l.183 2h.062c.615-1 1.598-1.678 2.946-1.678 1.025 0 1.854.285 2.487 1.001.637.717.954 1.679.954 3.03v5.647z" />
              <ellipse cx="6.5" cy="6.5" rx="1.55" ry="1.5" />
            </svg>
          </a>
          <a className="social-button" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/techneith" title="Facebook">
            <svg stroke="dimGray" fill="dimGray" strokeWidth="0" version="1.2" baseProfile="tiny" viewBox="0 0 24 24" aria-hidden="true" focusable="false" height="25" width="25" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 10h3v3h-3v7h-3v-7h-3v-3h3v-1.255c0-1.189.374-2.691 1.118-3.512.744-.823 1.673-1.233 2.786-1.233h2.096v3h-2.1c-.498 0-.9.402-.9.899v2.101z" />
            </svg>
          </a>
        </div>
        <div className="flex flex-col pt-2 pb-2 justify-center items-center">
          <p className="text-gray-700 w-10/12 sm:w-full text-center">
            © Copyright 2017-2026, Techneith. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}