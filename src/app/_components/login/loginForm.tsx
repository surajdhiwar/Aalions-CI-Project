import { useEffect, useState } from "react";
import AuthModal from "./Authmodel";
function LoginForm ()
{
   const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    const a = Math.floor(Math.random() * 10);
    const b = Math.floor(Math.random() * 10);
    setNum1(a);
    setNum2(b);
    setCaptchaAnswer((a - b).toString()); // using subtraction
    setUserCaptcha(""); // reset user input
  };

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (userCaptcha.trim() === captchaAnswer) {
      setError("");
      alert("Captcha correct! Form submitted.");
      // proceed with form logic
    } else {
      setError("Incorrect captcha. Try again.");
      generateCaptcha();
    }
  };
    const [showModal, setShowModal] = useState(false);


    return(
         <section>
                  <AuthModal show={showModal} onClose={() => setShowModal(false)} />

             <div
      className="relative w-full min-h-screen bg-[url('/pexels-anna-nekrashevich-7552374.jpg')] bg-cover bg-no-repeat bg-center flex items-center justify-center px-6 "
      id="clientData"
    >
      {/* Dark overlay */}
       <div className="absolute inset-0 bg-black opacity-50 z-0" />

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 items-center gap-10 text-white">
        {/* Left text */}
        <div>
          <h1 className="text-4xl font-bold mb-4">Explore...<br />The test portal</h1>
          <h2 className="text-xl font-semibold mb-2">
            Sign up to experience the portal and take a free mock test.
          </h2>
          <p className="text-md">
            Our Integrated Methodology ensures that you achieve your dream scores!
          </p>
        </div>

        {/* Signup Form */}
        <div className=" bg-opacity-1 p-6 rounded-lg w-full max-w-md text-white shadow-md border border-black border-opacity-20">
          <h3 className="text-2xl font-semibold text-center mb-4">Sign Up</h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-2 bg-white bg-opacity-20 text-black border border-black border-opacity-30 rounded focus:outline-none"
            />
            <div className="flex gap-2">
              <select className="w-1/3 px-2 py-2 bg-white bg-opacity-20 text-black border border-black border-opacity-30 rounded">
                 <option value="297">ABW +297</option> 
                                                                   <option value="93">AFG +93</option> 
                                                                    <option value="244">AGO +244</option> 
                                                                    <option value="1264">AIA +1264</option> 
                                                                    <option value="355">ALB +355</option> 
                                                                    <option value="376">AND +376</option> 
                                                                    <option value="599">ANT +599</option> 
                                                                    <option value="971">ARE +971</option> 
                                                                    <option value="54">ARG +54</option> 
                                                                    <option value="374">ARM +374</option> 
                                                                    <option value="1684">ASM +1684</option> 
                                                                    <option value="1268">ATG +1268</option> 
                                                                    <option value="61">AUS +61</option> 
                                                                    <option value="43">AUT +43</option> 
                                                                    <option value="994">AZE +994</option> 
                                                                    <option value="257">BDI +257</option> 
                                                                    <option value="32">BEL +32</option> 
                                                                    <option value="229">BEN +229</option> 
                                                                    <option value="226">BFA +226</option> 
                                                                    <option value="880">BGD +880</option> 
                                                                    <option value="359">BGR +359</option> 
                                                                    <option value="973">BHR +973</option> 
                                                                    <option value="1242">BHS +1242</option> 
                                                                    <option value="387">BIH +387</option> 
                                                                    <option value="375">BLR +375</option> 
                                                                    <option value="501">BLZ +501</option> 
                                                                    <option value="1441">BMU +1441</option> 
                                                                    <option value="591">BOL +591</option> 
                                                                    <option value="55">BRA +55</option> 
                                                                    <option value="1246">BRB +1246</option> 
                                                                    <option value="673">BRN +673</option> 
                                                                    <option value="975">BTN +975</option> 
                                                                    <option value="267">BWA +267</option> 
                                                                    <option value="236">CAF +236</option> 
                                                                    <option value="1">CAN +1</option> 
                                                                    <option value="672">CCK +672</option> 
                                                                    <option value="41">CHE +41</option> 
                                                                    <option value="56">CHL +56</option> 
                                                                    <option value="86">CHN +86</option> 
                                                                    <option value="225">CIV +225</option> 
                                                                    <option value="237">CMR +237</option> 
                                                                    <option value="242">COD +242</option> 
                                                                    <option value="242">COG +242</option> 
                                                                    <option value="682">COK +682</option> 
                                                                    <option value="57">COL +57</option> 
                                                                    <option value="269">COM +269</option> 
                                                                    <option value="238">CPV +238</option> 
                                                                    <option value="506">CRI +506</option> 
                                                                    <option value="53">CUB +53</option> 
                                                                    <option value="61">CXR +61</option> 
                                                                    <option value="1345">CYM +1345</option> 
                                                                    <option value="357">CYP +357</option> 
                                                                    <option value="420">CZE +420</option> 
                                                                    <option value="49">DEU +49</option> 
                                                                    <option value="253">DJI +253</option> 
                                                                    <option value="1767">DMA +1767</option> 
                                                                    <option value="45">DNK +45</option> 
                                                                    <option value="1809">DOM +1809</option> 
                                                                    <option value="213">DZA +213</option> 
                                                                    <option value="593">ECU +593</option> 
                                                                    <option value="20">EGY +20</option> 
                                                                    <option value="291">ERI +291</option> 
                                                                    <option value="212">ESH +212</option> 
                                                                    <option value="34">ESP +34</option> 
                                                                    <option value="372">EST +372</option> 
                                                                    <option value="251">ETH +251</option> 
                                                                    <option value="358">FIN +358</option> 
                                                                    <option value="679">FJI +679</option> 
                                                                    <option value="500">FLK +500</option> 
                                                                    <option value="33">FRA +33</option> 
                                                                    <option value="298">FRO +298</option> 
                                                                    <option value="691">FSM +691</option> 
                                                                    <option value="241">GAB +241</option> 
                                                                    <option value="44">GBR +44</option> 
                                                                    <option value="995">GEO +995</option> 
                                                                    <option value="233">GHA +233</option> 
                                                                    <option value="350">GIB +350</option> 
                                                                    <option value="224">GIN +224</option> 
                                                                    <option value="590">GLP +590</option> 
                                                                    <option value="220">GMB +220</option> 
                                                                    <option value="245">GNB +245</option> 
                                                                    <option value="240">GNQ +240</option> 
                                                                    <option value="30">GRC +30</option> 
                                                                    <option value="1473">GRD +1473</option> 
                                                                    <option value="299">GRL +299</option> 
                                                                    <option value="502">GTM +502</option> 
                                                                    <option value="594">GUF +594</option> 
                                                                    <option value="1671">GUM +1671</option> 
                                                                    <option value="592">GUY +592</option> 
                                                                    <option value="852">HKG +852</option> 
                                                                    <option value="504">HND +504</option> 
                                                                    <option value="385">HRV +385</option> 
                                                                    <option value="509">HTI +509</option> 
                                                                    <option value="36">HUN +36</option> 
                                                                    <option value="62">IDN +62</option> 
                                                                    <option value="91">IND +91</option> 
                                                                    <option value="353">IRL +353</option> 
                                                                    <option value="98">IRN +98</option> 
                                                                    <option value="964">IRQ +964</option> 
                                                                    <option value="354">ISL +354</option> 
                                                                    <option value="972">ISR +972</option> 
                                                                    <option value="39">ITA +39</option> 
                                                                    <option value="1876">JAM +1876</option> 
                                                                    <option value="962">JOR +962</option> 
                                                                    <option value="81">JPN +81</option> 
                                                                    <option value="7">KAZ +7</option> 
                                                                    <option value="254">KEN +254</option> 
                                                                    <option value="996">KGZ +996</option> 
                                                                    <option value="855">KHM +855</option> 
                                                                    <option value="686">KIR +686</option> 
                                                                    <option value="1869">KNA +1869</option> 
                                                                    <option value="82">KOR +82</option> 
                                                                    <option value="965">KWT +965</option> 
                                                                    <option value="856">LAO +856</option> 
                                                                    <option value="961">LBN +961</option> 
                                                                    <option value="231">LBR +231</option> 
                                                                    <option value="218">LBY +218</option> 
                                                                    <option value="1758">LCA +1758</option> 
                                                                    <option value="423">LIE +423</option> 
                                                                    <option value="94">LKA +94</option> 
                                                                    <option value="266">LSO +266</option> 
                                                                    <option value="370">LTU +370</option> 
                                                                    <option value="352">LUX +352</option> 
                                                                    <option value="371">LVA +371</option> 
                                                                    <option value="853">MAC +853</option> 
                                                                    <option value="212">MAR +212</option> 
                                                                    <option value="377">MCO +377</option> 
                                                                    <option value="373">MDA +373</option> 
                                                                    <option value="261">MDG +261</option> 
                                                                    <option value="960">MDV +960</option> 
                                                                    <option value="52">MEX +52</option> 
                                                                    <option value="692">MHL +692</option> 
                                                                    <option value="389">MKD +389</option> 
                                                                    <option value="223">MLI +223</option> 
                                                                    <option value="356">MLT +356</option> 
                                                                    <option value="95">MMR +95</option> 
                                                                    <option value="976">MNG +976</option> 
                                                                    <option value="1670">MNP +1670</option> 
                                                                    <option value="258">MOZ +258</option> 
                                                                    <option value="222">MRT +222</option> 
                                                                    <option value="1664">MSR +1664</option> 
                                                                    <option value="596">MTQ +596</option> 
                                                                    <option value="230">MUS +230</option> 
                                                                    <option value="265">MWI +265</option> 
                                                                    <option value="60">MYS +60</option> 
                                                                    <option value="269">MYT +269</option> 
                                                                    <option value="264">NAM +264</option> 
                                                                    <option value="687">NCL +687</option> 
                                                                    <option value="227">NER +227</option> 
                                                                    <option value="672">NFK +672</option> 
                                                                    <option value="234">NGA +234</option> 
                                                                    <option value="505">NIC +505</option> 
                                                                    <option value="683">NIU +683</option> 
                                                                    <option value="31">NLD +31</option> 
                                                                    <option value="47">NOR +47</option> 
                                                                    <option value="977">NPL +977</option> 
                                                                    <option value="674">NRU +674</option> 
                                                                    <option value="64">NZL +64</option> 
                                                                    <option value="968">OMN +968</option> 
                                                                    <option value="92">PAK +92</option> 
                                                                    <option value="507">PAN +507</option> 
                                                                    <option value="51">PER +51</option> 
                                                                    <option value="63">PHL +63</option> 
                                                                    <option value="680">PLW +680</option> 
                                                                    <option value="675">PNG +675</option> 
                                                                    <option value="48">POL +48</option> 
                                                                    <option value="1787">PRI +1787</option> 
                                                                    <option value="850">PRK +850</option> 
                                                                    <option value="351">PRT +351</option> 
                                                                    <option value="595">PRY +595</option> 
                                                                    <option value="970">PSE +970</option> 
                                                                    <option value="689">PYF +689</option> 
                                                                    <option value="974">QAT +974</option> 
                                                                    <option value="262">REU +262</option> 
                                                                    <option value="70">RUS +70</option> 
                                                                    <option value="250">RWA +250</option> 
                                                                    <option value="966">SAU +966</option> 
                                                                    <option value="249">SDN +249</option> 
                                                                    <option value="221">SEN +221</option> 
                                                                    <option value="65">SGP +65</option> 
                                                                    <option value="290">SHN +290</option> 
                                                                    <option value="47">SJM +47</option> 
                                                                    <option value="677">SLB +677</option> 
                                                                    <option value="232">SLE +232</option> 
                                                                    <option value="503">SLV +503</option> 
                                                                    <option value="378">SMR +378</option> 
                                                                    <option value="252">SOM +252</option> 
                                                                    <option value="508">SPM +508</option> 
                                                                    <option value="239">STP +239</option> 
                                                                    <option value="597">SUR +597</option> 
                                                                    <option value="421">SVK +421</option> 
                                                                    <option value="386">SVN +386</option> 
                                                                    <option value="46">SWE +46</option> 
                                                                    <option value="268">SWZ +268</option> 
                                                                    <option value="248">SYC +248</option> 
                                                                    <option value="963">SYR +963</option> 
                                                                    <option value="1649">TCA +1649</option> 
                                                                    <option value="235">TCD +235</option> 
                                                                    <option value="228">TGO +228</option> 
                                                                    <option value="66">THA +66</option> 
                                                                    <option value="992">TJK +992</option> 
                                                                    <option value="690">TKL +690</option> 
                                                                    <option value="7370">TKM +7370</option> 
                                                                    <option value="676">TON +676</option> 
                                                                    <option value="1868">TTO +1868</option> 
                                                                    <option value="216">TUN +216</option> 
                                                                    <option value="90">TUR +90</option> 
                                                                    <option value="688">TUV +688</option> 
                                                                    <option value="886">TWN +886</option> 
                                                                    <option value="255">TZA +255</option> 
                                                                    <option value="256">UGA +256</option> 
                                                                    <option value="380">UKR +380</option> 
                                                                    <option value="598">URY +598</option> 
                                                                    <option value="1">USA +1</option> 
                                                                    <option value="998">UZB +998</option> 
                                                                    <option value="39">VAT +39</option> 
                                                                    <option value="1784">VCT +1784</option> 
                                                                    <option value="58">VEN +58</option> 
                                                                    <option value="1284">VGB +1284</option> 
                                                                    <option value="1340">VIR +1340</option> 
                                                                    <option value="84">VNM +84</option> 
                                                                    <option value="678">VUT +678</option> 
                                                                    <option value="681">WLF +681</option> 
                                                                    <option value="684">WSM +684</option> 
                                                                    <option value="967">YEM +967</option> 
                                                                    <option value="27">ZAF +27</option> 
                                                                    <option value="260">ZMB +260</option> 
                                                                    <option value="263">ZWE +263</option> 

              </select>
              <input
                type="text"
                placeholder="Mobile Number"
                className="w-2/3 px-4 py-2 bg-white bg-opacity-20 text-black border border-black border-opacity-30 rounded"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 bg-white bg-opacity-20 text-black border border-black border-opacity-30 rounded"
            />
            <select className="w-full px-4 py-2 bg-white bg-opacity-20 text-black border border-black border-opacity-30 rounded">
              <option>Select Course</option>
              <option>English</option>
              <option>IELTS</option>
              <option>PTE</option>
              <option>TOEFL</option>
               <option>CELPIP</option>
              <option>OET(occupational English Test)</option>
              <option>DET(Duolingo English Test)</option>
              <option>PTE core</option>
            </select>
            <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Enter Captcha"
                  value={userCaptcha}
                  onChange={(e) => setUserCaptcha(e.target.value)}
                  className="w-2/3 px-4 py-2 bg-white bg-opacity-20 text-black border border-black border-opacity-30 rounded"
                />
                <div className="bg-white px-3 py-2 rounded text-black border-black font-semibold">
                  {num1} - {num2}
                </div>
              </div>
              {error && (
                <p className="text-red-600 text-sm font-semibold">{error}</p>
              )}

            <button
              type="submit"
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 transition rounded text-black font-semibold"
            >
              SUBMIT
            </button>
            <p className="text-center text-sm mt-2">
              Already have an account?{''}
             <button
                    type="button"
                    onClick={() => setShowModal(true)}
                    className="underline text-black"
                  >
                    LOGIN
                  </button>

            </p>
          </form>
        </div> 
      </div>
    </div>
        </section>
    )
}
export default LoginForm;