import React, { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import PageWrapper from '../components/PageWrapper';
import {
  UploadCloud,
  ScanLine,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Camera,
  X,
  Download,
  Languages,
  ShieldCheck,
  ListFilter,
  Sparkles,
  Info,
  History,
  ShieldAlert,
  AlertOctagon,
  XCircle,
  HelpCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SeverityMeter from '../components/SeverityMeter';
import DosageCalculator from '../components/DosageCalculator';
import PlantDoctorChat from '../components/PlantDoctorChat';
import WeatherRiskAlert from '../components/WeatherRiskAlert';
import KisanHelplineModal from '../components/KisanHelplineModal';

const SAMPLES = [
  { name: 'Early Blight',  path: '/samples/early_blight.jpg', tag: 'Fungal'   },
  { name: 'Late Blight',   path: '/samples/late_blight.jpg',  tag: 'Oomycete' },
  { name: 'Septoria Spot', path: '/samples/septoria.jpg',      tag: 'Fungal'   },
  { name: 'Healthy Leaf',  path: '/samples/healthy.jpg',       tag: 'Healthy'  },
];

export default function DetectPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl]     = useState(null);
  const [loading, setLoading]           = useState(false);
  const [result, setResult]             = useState(null);
  const [error, setError]               = useState('');
  const [dragActive, setDragActive]     = useState(false);
  const [showAllClasses, setShowAllClasses] = useState(false);
  const [language, setLanguage]         = useState('en');
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef       = useRef(null);
  const mediaStreamRef = useRef(null);
  const fileInputRef   = useRef(null);

  const handleFileChange = (file) => {
    setError('');
    setResult(null);
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a valid image file (JPEG, PNG, or WebP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size exceeds 10MB. Please upload a smaller image.');
      return;
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFileChange(e.dataTransfer.files[0]);
  };

  const handleLoadSample = async (samplePath, sampleName) => {
    try {
      setError('');
      setResult(null);
      const res  = await fetch(samplePath);
      const blob = await res.blob();
      const file = new File([blob], `${sampleName.toLowerCase().replace(/\s+/g, '_')}.jpg`, { type: 'image/jpeg' });
      handleFileChange(file);
    } catch {
      setError('Failed to load sample image.');
    }
  };

  const startCamera = async () => {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } },
      });
      mediaStreamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play(); }
      }, 100);
    } catch {
      setError('Unable to access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    mediaStreamRef.current = null;
    setCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas   = document.createElement('canvas');
    canvas.width   = videoRef.current.videoWidth  || 640;
    canvas.height  = videoRef.current.videoHeight || 480;
    canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) { handleFileChange(new File([blob], `capture_${Date.now()}.jpg`, { type: 'image/jpeg' })); stopCamera(); }
    }, 'image/jpeg', 0.92);
  };

  useEffect(() => () => stopCamera(), []);

  const handlePredict = async () => {
    if (!selectedFile) { setError('Please select an image first.'); return; }
    setLoading(true);
    setError('');
    const formData = new FormData();
    formData.append('file', selectedFile);
    try {
      const res = await api.post('/predict', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetDetection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError('');
    setShowAllClasses(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    stopCamera();
  };

  const handlePrintPDF = () => {
    if (!result) return;
    const isHindi    = language === 'hi';
    const title      = isHindi && result.hindi_name        ? result.hindi_name        : result.predicted_class;
    const desc       = isHindi && result.hindi_description ? result.hindi_description : result.description;
    const symptoms   = isHindi && result.hindi_symptoms?.length  ? result.hindi_symptoms  : result.symptoms;
    const prevention = isHindi && result.hindi_prevention?.length ? result.hindi_prevention : result.prevention;
    const reportId   = `PG-${Math.floor(100000 + Math.random() * 900000)}`;
    const win = window.open('', '_blank');
    win.document.write(`<!DOCTYPE html><html><head><title>Report ${reportId}</title>
    <style>body{font-family:Arial,sans-serif;padding:30px;color:#1f2937}
    .header{display:flex;justify-content:space-between;border-bottom:3px solid #16a34a;padding-bottom:16px;margin-bottom:20px}
    .logo{font-size:20px;font-weight:900;color:#15803d}
    .badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:bold}
    .result-box{border:2px solid ${result.is_healthy ? '#16a34a' : '#dc2626'};border-radius:12px;padding:16px;margin-bottom:20px;background:${result.is_healthy ? '#f0fdf4' : '#fff1f2'}}
    h2{margin:0 0 6px;font-size:20px}
    .conf{font-size:16px;font-weight:800;color:#16a34a}
    .section{font-weight:800;text-transform:uppercase;font-size:12px;color:#374151;margin-top:20px;margin-bottom:8px;border-left:4px solid #16a34a;padding-left:8px}
    ul{padding-left:18px;line-height:1.7;font-size:13px}
    .footer{margin-top:30px;padding-top:16px;border-top:1px solid #e5e7eb;font-size:11px;color:#6b7280;text-align:center}
    img{width:120px;height:120px;object-fit:cover;border-radius:8px}
    @media print{button{display:none}}</style></head>
    <body>
    <div class="header">
      <div><div class="logo">🌿 PlantGuard AI</div><div style="font-size:11px;color:#6b7280">Plant Pathology Report</div></div>
      <div style="text-align:right"><div style="font-weight:bold">ID: ${reportId}</div><div style="font-size:11px;color:#6b7280">${new Date().toLocaleString()}</div></div>
    </div>
    <div class="result-box">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div>
          <span class="badge" style="background:${result.is_healthy ? '#dcfce7' : '#fee2e2'};color:${result.is_healthy ? '#166534' : '#991b1b'}">${result.is_healthy ? 'Healthy' : 'Disease Detected'}</span>
          <h2 style="margin-top:8px">${title}</h2>
          <div class="conf">Confidence: ${result.confidence_score}%</div>
        </div>
        ${previewUrl ? `<img src="${previewUrl}" alt="Leaf"/>` : ''}
      </div>
      <p style="margin-top:12px;font-size:13px;line-height:1.6">${desc || ''}</p>
    </div>
    ${symptoms?.length  ? `<div class="section">Symptoms</div><ul>${symptoms.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}
    ${prevention?.length ? `<div class="section">Prevention & Treatment</div><ul>${prevention.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
    <div class="footer"><p>${result.disclaimer || ''}</p><p>PlantGuard AI — B.Tech Capstone Project</p></div>
    <script>window.onload=()=>window.print();</script>
    </body></html>`);
    win.document.close();
  };

  const isHindi          = language === 'hi';
  const displayTitle     = isHindi && result?.hindi_name        ? result.hindi_name        : result?.predicted_class;
  const displayDesc      = isHindi && result?.hindi_description ? result.hindi_description : result?.description;
  const displaySymptoms  = isHindi && result?.hindi_symptoms?.length  ? result.hindi_symptoms  : result?.symptoms;
  const displayPrevention= isHindi && result?.hindi_prevention?.length ? result.hindi_prevention : result?.prevention;

  return (
    <PageWrapper>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <div className="reveal flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900">Disease Detection</h1>
            <p className="text-sm text-gray-500 mt-0.5">Upload a leaf image to check for diseases</p>
          </div>
          <div className="flex items-center gap-2">
            <KisanHelplineModal />
            <Link to="/history" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-bold transition-colors">
              <History className="w-3.5 h-3.5" />
              History
            </Link>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2.5 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm anim-shake">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Left: Upload Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="card p-6 space-y-5 anim-fade-up delay-100">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-700">Upload Leaf Image</h3>
                {!cameraActive ? (
                  <button
                    onClick={startCamera}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-green-50 hover:text-green-700 hover:scale-105 hover:-translate-y-0.5 rounded-lg transition-all duration-200"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    Live Camera
                  </button>
                ) : (
                  <button
                    onClick={stopCamera}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:scale-105 rounded-lg transition-all duration-200"
                  >
                    <X className="w-3.5 h-3.5" />
                    Close
                  </button>
                )}
              </div>

              {/* Camera View */}
              {cameraActive ? (
                <div className="relative rounded-2xl overflow-hidden bg-black border-2 border-green-500 anim-scale-pop">
                  <video ref={videoRef} playsInline autoPlay className="w-full h-60 object-cover" />
                  <div className="absolute inset-6 border-2 border-dashed border-green-400/70 rounded-xl pointer-events-none flex items-center justify-center">
                    <span className="text-[11px] font-bold text-white bg-black/60 px-3 py-1 rounded-full">Center leaf in frame</span>
                  </div>
                  <div className="p-3 bg-black/80 flex justify-center gap-3">
                    <button onClick={capturePhoto} className="btn-primary text-xs py-2 px-5">
                      <Camera className="w-4 h-4" /> Capture
                    </button>
                    <button onClick={stopCamera} className="btn-secondary text-xs py-2 px-4">Cancel</button>
                  </div>
                </div>
              ) : (
                /* Upload Zone */
                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`upload-zone border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer flex flex-col items-center justify-center min-h-[200px] transition-all ${
                    dragActive ? 'border-green-500 bg-green-50/50 scale-[1.005]' : 'border-gray-200 hover:border-green-400 hover:bg-green-50/30'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => handleFileChange(e.target.files[0])}
                  />
                  {previewUrl ? (
                    <div className="space-y-3 anim-scale-pop">
                      <div className="relative mx-auto w-44 h-44 rounded-xl overflow-hidden border-2 border-green-400/50 shadow-md img-zoom">
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                      <p className="text-xs text-gray-500 font-medium truncate max-w-[200px]">{selectedFile?.name}</p>
                      <p className="text-xs text-green-600 font-semibold">Click or drag to replace</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mx-auto hover:scale-110 transition-transform duration-300">
                        <UploadCloud className="w-8 h-8" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-700">Drag & Drop Image Here</span>
                      </div>
                      <button
                        type="button"
                        className="btn-primary text-xs py-2 px-5"
                        onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                      >
                        Choose Image
                      </button>
                      <p className="text-xs text-gray-400">Supported: JPG, PNG | Max Size: 5MB</p>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handlePredict}
                  disabled={!selectedFile || loading}
                  className={`btn-primary flex-1 py-2.5 ${selectedFile && !loading ? 'anim-glow' : ''}`}
                >
                  {loading ? (
                    <>
                      <span className="dot-bounce text-white flex gap-1">
                        <span /><span /><span />
                      </span>
                      <span className="ml-2">Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <ScanLine className="w-4 h-4" />
                      Analyze Image
                    </>
                  )}
                </button>
                {previewUrl && (
                  <button onClick={resetDetection} className="btn-secondary p-2.5 group" title="Reset">
                    <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                  </button>
                )}
              </div>

              <p className="text-xs text-gray-400 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-green-500" />
                Note: Strictly for Tomato Leaves. Non-tomato images will be automatically rejected.
              </p>
            </div>

            {/* Sample Leaves */}
            <div className="card p-5 space-y-3 anim-fade-up delay-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 anim-bounce" />
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Quick Test Samples</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {SAMPLES.map((sample, i) => (
                  <button
                    key={i}
                    onClick={() => handleLoadSample(sample.path, sample.name)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-green-50 hover:border-green-300 transition-all group text-left hover-lift anim-scale-pop"
                    style={{ animationDelay: `${200 + i * 60}ms` }}
                  >
                    <img
                      src={sample.path}
                      alt={sample.name}
                      className="w-10 h-10 rounded-lg object-cover border border-gray-200 group-hover:scale-105 transition-transform"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <div>
                      <div className="text-xs font-bold text-gray-800 group-hover:text-green-700">{sample.name}</div>
                      <div className="text-[10px] text-gray-400">{sample.tag}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Result Panel */}
          <div className="lg:col-span-7">
            {result ? (
              result.is_valid_tomato_leaf === false ? (
                /* REJECTION CARD - NON-TOMATO LEAF DETECTED */
                <div className="card p-6 space-y-5 border-2 border-red-200 bg-gradient-to-b from-red-50/40 to-white anim-flip-in">
                  {/* Rejection Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-red-100">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 anim-badge-pop">
                          <XCircle className="w-4 h-4 text-red-600" />
                          {isHindi ? 'स्कैन अस्वीकृत' : 'Scan Rejected'}
                        </span>
                        <span className="text-xs font-semibold text-gray-500 bg-white border border-gray-200 px-2.5 py-1 rounded-full">
                          {isHindi ? 'अमान्य स्कैन' : 'Non-Tomato Leaf'}
                        </span>
                      </div>
                      <h2 className="text-xl font-black text-gray-900 leading-tight">
                        {isHindi && result.hindi_name ? result.hindi_name : result.predicted_class}
                      </h2>
                    </div>

                    <div className="flex-shrink-0">
                      <button
                        onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                        className="btn-secondary text-xs py-1.5 px-3 gap-1.5 hover:scale-105 transition-all duration-200"
                        title="Toggle Hindi/English"
                      >
                        <Languages className="w-3.5 h-3.5 text-red-600" />
                        {language === 'en' ? 'हिंदी' : 'English'}
                      </button>
                    </div>
                  </div>

                  {/* Rejection Reason Alert Box */}
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-sm text-red-800">
                      <ShieldAlert className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span>{isHindi ? 'अस्वीकृति का कारण' : 'Rejection Reason'}:</span>
                    </div>
                    <p className="text-xs text-red-700 leading-relaxed font-medium pl-6">
                      {isHindi && result.rejection_reason_hi ? result.rejection_reason_hi : result.rejection_reason}
                    </p>
                  </div>

                  {/* Scanned Image Preview with Rejected Overlay */}
                  {previewUrl && (
                    <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-red-300 flex-shrink-0">
                        <img src={previewUrl} alt="Rejected upload" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-red-900/35 flex items-center justify-center">
                          <span className="text-[10px] font-black uppercase text-white bg-red-600 px-2 py-0.5 rounded shadow">
                            REJECTED
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-gray-800">
                          {isHindi ? 'स्कैन की गई छवि' : 'Scanned Image'}
                        </div>
                        <p className="text-xs text-gray-500 leading-snug">
                          {isHindi
                            ? 'यह फोटो टमाटर की पत्ती के रूप में प्रमाणित नहीं हो सकी। गलत रिपोर्ट से बचाव के लिए इसे डेटाबेस में दर्ज नहीं किया गया है।'
                            : 'This image did not match verified tomato leaf pathology. To prevent incorrect diagnoses, it has been rejected and not recorded in history.'}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Policy Alert Box */}
                  <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5 text-xs text-amber-900">
                    <div className="font-bold flex items-center gap-1.5 text-amber-800">
                      <AlertOctagon className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                      {isHindi ? 'केवल टमाटर की पत्तियां मान्य हैं' : 'Strict Tomato Leaf Only System'}
                    </div>
                    <p className="text-amber-700 leading-relaxed">
                      {isHindi
                        ? 'यह AI प्रणाली केवल टमाटर की पत्तियों में 9 प्रमुख बीमारियों और स्वस्थ पत्ती की पहचान के लिए बनाई गई है। चेहरे, हाथ, वाहन, खाली पन्ने या अन्य पौधों की फोटो को अस्वीकार कर दिया जाता है ताकि किसानों को गलत सलाह न मिले।'
                        : 'This AI system is strictly dedicated to Tomato Leaf pathology (Early Blight, Late Blight, Bacterial Spot, Leaf Mold, Septoria, Spider Mites, Target Spot, Yellow Leaf Curl, Mosaic Virus, and Healthy). Faces, objects, or non-tomato foliage are automatically rejected to maintain diagnostic integrity.'}
                    </p>
                  </div>

                  {/* How to scan correctly */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-gray-700 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-green-600" />
                      {isHindi ? 'सटीक परिणाम के लिए सुझाव' : 'How to Scan an Accepted Tomato Leaf'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {(isHindi && result.hindi_prevention?.length ? result.hindi_prevention : result.prevention).map((tip, i) => (
                        <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100 text-gray-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => {
                        resetDetection();
                        fileInputRef.current?.click();
                      }}
                      className="btn-primary text-xs py-2 px-4 gap-1.5"
                    >
                      <UploadCloud className="w-3.5 h-3.5" />
                      {isHindi ? 'नई पत्ती अपलोड करें' : 'Upload Valid Leaf'}
                    </button>
                    <button
                      onClick={() => handleLoadSample('/samples/healthy.jpg', 'Healthy')}
                      className="btn-secondary text-xs py-2 px-4 gap-1.5 text-green-700 bg-green-50 border-green-200 hover:bg-green-100"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-green-600" />
                      {isHindi ? 'टमाटर का सैंपल टेस्ट करें' : 'Try Tomato Sample'}
                    </button>
                    <button onClick={resetDetection} className="btn-secondary text-xs py-2 px-4">
                      {isHindi ? 'रीसेट करें' : 'Reset'}
                    </button>
                  </div>
                </div>
              ) : (
                /* VALID TOMATO LEAF RESULT CARD */
                <div className="card p-6 space-y-5 anim-flip-in">

                {/* Result Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-gray-100">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold anim-badge-pop ${
                        result.is_healthy ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {result.is_healthy
                          ? <><CheckCircle2 className="w-3.5 h-3.5" /> Healthy</>
                          : <><AlertTriangle className="w-3.5 h-3.5" /> Disease Detected</>
                        }
                      </span>
                      <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full anim-badge-pop delay-100">
                        {result.disease_type}
                      </span>
                    </div>

                    <h2 className="text-xl font-black text-gray-900 leading-tight anim-slide-left">
                      {displayTitle}
                    </h2>

                    {/* Confidence Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-500">Confidence</span>
                        <span className="text-lg font-black text-green-600 anim-count-up">{result.confidence_score}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full confidence-bar ${
                            result.confidence_score > 85 ? 'bg-green-500' :
                            result.confidence_score > 60 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(result.confidence_score, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-row sm:flex-col items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                      className="btn-secondary text-xs py-1.5 px-3 gap-1.5 hover:scale-105 transition-all duration-200"
                      title="Toggle Hindi/English"
                    >
                      <Languages className="w-3.5 h-3.5 text-green-600" />
                      {language === 'en' ? 'हिंदी' : 'English'}
                    </button>
                    <button
                      onClick={handlePrintPDF}
                      className="btn-primary text-xs py-1.5 px-3 gap-1.5 hover:scale-105 transition-all duration-200"
                    >
                      <Download className="w-3.5 h-3.5" />
                      PDF Report
                    </button>
                  </div>
                </div>

                {/* Leaf Damage Severity Meter */}
                <SeverityMeter
                  confidence={result.confidence_score}
                  isHealthy={result.is_healthy}
                  isHindi={isHindi}
                />

                {/* Uploaded Image preview */}
                {previewUrl && (
                  <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100 anim-fade-in">
                    <div className="img-zoom rounded-xl flex-shrink-0">
                      <img
                        src={previewUrl}
                        alt="Analyzed leaf"
                        className="w-20 h-20 rounded-xl object-cover border-2 border-green-200 shadow-sm"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-600">Analyzed Image</div>
                      <div className="text-xs text-gray-400 mt-0.5 truncate max-w-[200px]">{selectedFile?.name}</div>
                    </div>
                  </div>
                )}

                {/* About This Disease */}
                {displayDesc && (
                  <div className="space-y-2 anim-fade-up">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-gray-600 flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-green-600" />
                      {isHindi ? 'रोग का विवरण' : 'About This Disease'}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                      {displayDesc}
                    </p>
                  </div>
                )}

                {/* Symptoms */}
                {displaySymptoms?.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-gray-600 flex items-center gap-1.5">
                      <ListFilter className="w-3.5 h-3.5 text-green-600" />
                      {isHindi ? 'मुख्य लक्षण' : 'Symptoms'}
                    </h4>
                    <ul className="space-y-1.5">
                      {displaySymptoms.map((s, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-gray-600 anim-slide-left"
                          style={{ animationDelay: `${i * 60}ms` }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Prevention Tips */}
                {displayPrevention?.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-green-700 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                      {isHindi ? 'रोकथाम के उपाय' : 'Prevention Tips'}
                    </h4>
                    <div className="bg-green-50 border border-green-100 rounded-xl p-4 space-y-2">
                      {displayPrevention.map((tip, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-green-800 font-medium anim-slide-left hover:translate-x-1 transition-transform duration-200"
                          style={{ animationDelay: `${i * 60}ms` }}
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          {tip}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Dosage & Spray Recipe Calculator */}
                {!result.is_healthy && (
                  <div className="pt-2">
                    <DosageCalculator initialDisease={result.predicted_class} />
                  </div>
                )}

                {/* All class probabilities accordion */}
                {result.all_predictions?.length > 0 && (
                  <div className="pt-2 border-t border-gray-100">
                    <button
                      onClick={() => setShowAllClasses(!showAllClasses)}
                      className="flex items-center justify-between w-full py-2 text-xs font-semibold text-gray-500 hover:text-green-600 transition-colors hover:scale-[1.01] transition-transform duration-200"
                    >
                      <span>View All {result.all_predictions.length} Class Probabilities</span>
                      <span className="font-bold transition-transform duration-300" style={{ display:'inline-block', transform: showAllClasses ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
                    </button>
                    {showAllClasses && (
                      <div className="mt-2 space-y-2 anim-fade-up">
                        {result.all_predictions
                          .sort((a, b) => b.probability - a.probability)
                          .map((c, i) => (
                            <div key={i} className="flex items-center gap-3 text-xs py-1 anim-slide-left" style={{ animationDelay: `${i * 30}ms` }}>
                              <span className="text-gray-600 w-44 truncate font-medium">{c.display_name || c.class_name}</span>
                              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-green-500 rounded-full confidence-bar"
                                  style={{ width: `${Math.min(c.probability || c.confidence || 0, 100)}%` }}
                                />
                              </div>
                              <span className="font-bold text-gray-700 w-10 text-right">
                                {(c.probability || c.confidence || 0).toFixed(1)}%
                              </span>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-100">
                  <button onClick={resetDetection} className="btn-secondary text-xs py-2 px-4 group">
                    <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-300" />
                    Check Another Image
                  </button>
                  <Link to="/history" className="btn-secondary text-xs py-2 px-4">
                    <History className="w-3.5 h-3.5" />
                    View History
                  </Link>
                </div>
              </div>
              )
            ) : (
              /* Empty state */
              <div className="card p-10 flex flex-col items-center justify-center text-center min-h-[300px] space-y-4 anim-fade-up delay-150">
                <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center anim-float">
                  <ScanLine className="w-10 h-10 text-green-300" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-700 text-sm anim-fade-in delay-200">Prediction Result</h3>
                  <p className="text-xs text-gray-400 mt-1 max-w-xs anim-fade-in delay-250">
                    Upload a leaf image on the left and click "Analyze Image" to see the AI prediction result here.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 anim-fade-in delay-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span>Powered by CNN Model — 95%+ Accuracy</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Weather-Based Disease Risk Forecaster */}
        <div className="anim-fade-up delay-250">
          <WeatherRiskAlert />
        </div>

        {/* Disease Classes Showcase */}
        <div className="card p-6 space-y-4 anim-fade-up delay-300">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900">Supported Tomato Leaf Categories (Sample Images)</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {[
              { name: 'Target Spot',              img: '/samples/target_spot.jpg'   },
              { name: 'Tomato Mosaic Virus',       img: '/samples/mosaic_virus.jpg'  },
              { name: 'Yellow Leaf Curl Virus',    img: '/samples/yellow_curl.jpg'   },
              { name: 'Bacterial Spot',            img: '/samples/bacterial_spot.jpg'},
              { name: 'Early Blight',              img: '/samples/early_blight.jpg'  },
              { name: 'Healthy',                   img: '/samples/healthy.jpg'        },
              { name: 'Late Blight',               img: '/samples/late_blight.jpg'   },
              { name: 'Leaf Mold',                 img: '/samples/leaf_mold.jpg'     },
              { name: 'Septoria Leaf Spot',        img: '/samples/septoria.jpg'      },
              { name: 'Spider Mites',              img: '/samples/spider_mites.jpg'  },
            ].map((d, i) => (
              <div
                key={i}
                className="leaf-card img-zoom relative rounded-xl overflow-hidden border border-gray-200 cursor-pointer hover-lift anim-scale-pop"
                style={{ animationDelay: `${300 + i * 40}ms` }}
                onClick={() => handleLoadSample(d.img, d.name)}
              >
                <div className="h-24 bg-gray-100 relative overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    className="w-full h-full object-cover transition-transform duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.style.background = '#dcfce7';
                    }}
                  />
                </div>
                <div className="p-2 bg-gray-800 text-center">
                  <span className="text-[10px] font-bold text-white leading-tight block">{d.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating AI Plant Doctor Chatbot */}
      <PlantDoctorChat diseaseContext={result ? result.predicted_class : null} />
    </PageWrapper>
  );
}
