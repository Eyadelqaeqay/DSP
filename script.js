const questions = [
  // --- FIR and IIR Systems ---
  { id: 1, topic: "FIR and IIR Systems", question: "In an FIR system, the impulse response is", options: ["A. always unstable", "B. infinite in duration", "C. finite in duration", "D. always periodic"], answer: "C" },
  { id: 2, topic: "FIR and IIR Systems", question: "In an IIR system, the output depends on", options: ["A. only present input", "B. only past inputs", "C. only future inputs", "D. past outputs as well as past and present inputs"], answer: "D" },
  { id: 3, topic: "FIR and IIR Systems", question: "For a causal FIR system, h[n] depends only on", options: ["A. future input samples only", "B. present and past input samples", "C. future output samples only", "D. past output samples only"], answer: "B" },
  { id: 4, topic: "FIR and IIR Systems", question: "The special name for the output of a system when the input is δ[n] is", options: ["A. transfer function", "B. frequency response", "C. impulse response", "D. step response"], answer: "C" },
  { id: 5, topic: "FIR and IIR Systems", question: "The symbol T{·} in DSP lecture notes represents", options: ["A. the ROC", "B. the system transformation", "C. the time index", "D. the Fourier basis"], answer: "B" },
  { id: 6, topic: "FIR and IIR Systems", question: "A finite impulse response system is usually", options: ["A. always unstable", "B. always analog", "C. nonrecursive", "D. recursive"], answer: "C" },
  { id: 7, topic: "FIR and IIR Systems", question: "A recursive system is another name for", options: ["A. FIR system", "B. static system", "C. memoryless system", "D. IIR system"], answer: "D" },
  { id: 8, topic: "FIR and IIR Systems", question: "In a causal IIR system, the difference equation contains", options: ["A. no delay terms", "B. feedback terms", "C. only delta functions", "D. only feedforward terms"], answer: "B" },
  { id: 9, topic: "FIR and IIR Systems", question: "The general LCCDE is used to describe", options: ["A. only FIR systems", "B. only DTFT", "C. IIR systems", "D. only DFT"], answer: "C" },
  { id: 10, topic: "FIR and IIR Systems", question: "In the lecture, FIR systems were described as having h[n] that is", options: ["A. unbounded", "B. always complex", "C. noncausal by definition", "D. finite in time duration"], answer: "D" },
  { id: 11, topic: "FIR and IIR Systems", question: "Which of the following is true for FIR systems?", options: ["A. They require feedback", "B. They depend only on present and past input values", "C. They depend on future output values", "D. They have infinite memory by definition"], answer: "B" },
  { id: 12, topic: "FIR and IIR Systems", question: "Which of the following is true for IIR systems?", options: ["A. They are always memoryless", "B. They never use feedback", "C. They always have finite impulse response", "D. They may depend on past output values"], answer: "D" },
  { id: 13, topic: "FIR and IIR Systems", question: "A system with a finite number of nonzero impulse-response samples is", options: ["A. not time-invariant", "B. not linear", "C. FIR", "D. IIR"], answer: "C" },
  { id: 14, topic: "FIR and IIR Systems", question: "The output of an FIR system is computed from", options: ["A. only the latest output", "B. complex poles only", "C. a weighted sum of input samples", "D. the unit circle"], answer: "C" },
  { id: 15, topic: "FIR and IIR Systems", question: "The lecture classified FIR and IIR based on the duration of", options: ["A. the input", "B. the DFT bins", "C. the ROC", "D. the impulse response"], answer: "D" },
  { id: 16, topic: "FIR and IIR Systems", question: "If a system has feedback, it is typically", options: ["A. IIR", "B. FIR", "C. purely periodic", "D. memoryless"], answer: "A" },
  { id: 17, topic: "FIR and IIR Systems", question: "In the causal FIR form, h[n] can be written using", options: ["A. a finite sum of shifted impulses", "B. only zeros", "C. an integral over frequency", "D. only poles"], answer: "A" },
  { id: 18, topic: "FIR and IIR Systems", question: "A system that uses only feedforward terms is", options: ["A. noncausal always", "B. FIR", "C. IIR", "D. non-LTI"], answer: "B" },
  { id: 19, topic: "FIR and IIR Systems", question: "In lecture notation, y[n] represents the", options: ["A. frequency axis", "B. output sequence", "C. impulse response", "D. input sequence"], answer: "B" },
  { id: 20, topic: "FIR and IIR Systems", question: "x[n] is used to denote the", options: ["A. ROC", "B. output sequence", "C. filter order", "D. input sequence"], answer: "D" },
  { id: 21, topic: "FIR and IIR Systems", question: "The response of an LTI system to δ[n] is", options: ["A. h[n]", "B. y[n]", "C. x[n]", "D. H(ω)"], answer: "A" },
  { id: 22, topic: "FIR and IIR Systems", question: "A causal FIR system cannot depend on", options: ["A. present input samples", "B. future input samples", "C. a finite number of delays", "D. past input samples"], answer: "B" },
  { id: 23, topic: "FIR and IIR Systems", question: "A key difference between FIR and IIR is that IIR systems", options: ["A. are always unstable", "B. cannot be causal", "C. have no impulse response", "D. include output recursion"], answer: "D" },
  { id: 24, topic: "FIR and IIR Systems", question: "The lecture states that h[n] for an FIR system contains", options: ["A. no impulses", "B. a finite number of impulses", "C. only one zero", "D. an infinite number of impulses"], answer: "B" },
  { id: 25, topic: "FIR and IIR Systems", question: "The notation y[n] = T{x[n]} means", options: ["A. the ROC equals y[n]", "B. output is obtained by applying the system to the input", "C. input is obtained from output", "D. the impulse response is y[n]"], answer: "B" },
  { id: 26, topic: "FIR and IIR Systems", question: "A system with finite h[n] is often preferred because it is", options: ["A. not implementable", "B. always recursive", "C. always unstable", "D. easier to stabilize"], answer: "D" },
  { id: 27, topic: "FIR and IIR Systems", question: "The lecture's general FIR relation is a weighted sum of", options: ["A. delayed inputs", "B. delayed outputs", "C. frequency samples only", "D. continuous-time derivatives"], answer: "A" },
  { id: 28, topic: "FIR and IIR Systems", question: "The general IIR relation includes both x[n-k] and", options: ["A. y[n-k]", "B. h[n-k]", "C. H(ω-k)", "D. δ[n+k]"], answer: "A" },
  { id: 29, topic: "FIR and IIR Systems", question: "In DSP, impulse response fully characterizes", options: ["A. a noncausal sequence only", "B. a random process only", "C. a nonrecursive DFT", "D. an LTI system"], answer: "D" },
  { id: 30, topic: "FIR and IIR Systems", question: "The term finite-duration means the sequence is nonzero over", options: ["A. all time", "B. a limited time interval", "C. only negative time", "D. only one frequency bin"], answer: "B" },

  // --- Convolution ---
  { id: 31, topic: "Convolution", question: "The convolution of x[n] and h[n] is commonly written as", options: ["A. y[n] = x[n] - h[n]", "B. y[n] = x[n] + h[n]", "C. y[n] = x[n]/h[n]", "D. y[n] = x[n] * h[n]"], answer: "D" },
  { id: 32, topic: "Convolution", question: "The lecture listed two graphical methods for convolution: direct-summation and", options: ["A. flip-and-shift", "B. pole-zero and ROC", "C. integration and differentiation", "D. FFT and IFFT"], answer: "A" },
  { id: 33, topic: "Convolution", question: "Convolution is most directly used to find the output of", options: ["A. a time-varying controller", "B. a nonlinear system", "C. an LTI system", "D. a random number generator"], answer: "C" },
  { id: 34, topic: "Convolution", question: "In direct-summation convolution, the output is computed by", options: ["A. multiplying only the first samples", "B. placing poles on the unit circle", "C. sliding one sequence over the other and summing overlaps", "D. taking the Fourier transform first"], answer: "C" },
  { id: 35, topic: "Convolution", question: "In flip-and-shift convolution, one sequence is", options: ["A. integrated and differentiated", "B. windowed and normalized", "C. reversed and shifted before overlap is computed", "D. resampled and padded"], answer: "C" },
  { id: 36, topic: "Convolution", question: "Convolution of two finite-length sequences is", options: ["A. always infinite", "B. undefined", "C. also finite in length", "D. always periodic"], answer: "C" },
  { id: 37, topic: "Convolution", question: "For LTI systems, the output can be found from x[n] and h[n] by", options: ["A. convolution", "B. matrix transpose only", "C. correlation only", "D. ROC shifting"], answer: "A" },
  { id: 38, topic: "Convolution", question: "The response to an input impulse is used because it is", options: ["A. a special case of DFT", "B. the final frequency response", "C. a zero-pole mapping", "D. the building block of all inputs"], answer: "D" },
  { id: 39, topic: "Convolution", question: "In the lecture, one example found y[n] from an IIR system using", options: ["A. convolution with h[n]", "B. only the DFT", "C. only the ROC", "D. only a pole plot"], answer: "A" },
  { id: 40, topic: "Convolution", question: "The step response of an LTI system is the convolution of h[n] with", options: ["A. u[n]", "B. cos(ωn)", "C. e^{jωn}", "D. δ[n]"], answer: "A" },
  { id: 41, topic: "Convolution", question: "The commutative property of convolution says x[n]*h[n] equals", options: ["A. h[n]*x[n]", "B. x[n]-h[n]", "C. x[n]+h[n]", "D. x[n]/h[n]"], answer: "A" },
  { id: 42, topic: "Convolution", question: "The associative property allows convolution of three signals to be grouped in", options: ["A. only with FFT", "B. only right to left", "C. any order", "D. only left to right"], answer: "C" },
  { id: 43, topic: "Convolution", question: "The lecture showed convolution as polynomial multiplication in the", options: ["A. ROC definition", "B. DTFT periodicity", "C. z-domain interpretation", "D. time-domain impulse response"], answer: "C" },
  { id: 44, topic: "Convolution", question: "Convolution as matrix multiplication uses a Toeplitz-style", options: ["A. pole-zero matrix", "B. identity matrix", "C. convolution matrix", "D. unit-circle matrix"], answer: "C" },
  { id: 45, topic: "Convolution", question: "A basic property of convolution is that it is", options: ["A. commutative", "B. always unstable", "C. always imaginary", "D. always noncausal"], answer: "A" },
  { id: 46, topic: "Convolution", question: "A signal of length L convolved with one of length M gives length", options: ["A. L - M", "B. L + M", "C. max(L, M)", "D. L + M - 1"], answer: "D" },
  { id: 47, topic: "Convolution", question: "If x[n] = δ[n], then x[n] * h[n] equals", options: ["A. h[n]", "B. x[n]", "C. 0", "D. δ[n]"], answer: "A" },
  { id: 48, topic: "Convolution", question: "If h[n] = δ[n-n0], then convolution gives", options: ["A. no change in time shift", "B. a shifted version of the input", "C. an inverted version only", "D. a scaled version only"], answer: "B" },
  { id: 49, topic: "Convolution", question: "The lecture’s Example 5 and 6 used h[n] = (1/2)^n u[n] to study", options: ["A. IIR step and finite-duration inputs", "B. DFT symmetry", "C. filter cascade", "D. FIR zero placement"], answer: "A" },
  { id: 50, topic: "Convolution", question: "The direct-summation method is one of the two graphical ways of understanding", options: ["A. convolution", "B. aliasing", "C. sampling", "D. decimation"], answer: "A" },
  { id: 51, topic: "Convolution", question: "When using flip-and-shift, the first step is to", options: ["A. compute the inverse z-transform", "B. find the ROC", "C. take its DTFT", "D. flip one sequence in time"], answer: "D" },
  { id: 52, topic: "Convolution", question: "Convolution with an impulse train can be interpreted as", options: ["A. pole cancellation", "B. frequency warping", "C. windowing", "D. superposition of shifted copies"], answer: "D" },
  { id: 53, topic: "Convolution", question: "The output of an LTI system is fully determined by", options: ["A. the ROC only", "B. the input and the impulse response", "C. the bandwidth only", "D. the input only"], answer: "B" },
  { id: 54, topic: "Convolution", question: "The lecture example with polynomial multiplication demonstrates that convolution is", options: ["A. the same as differentiation", "B. only a numerical trick", "C. equivalent to taking square roots", "D. equivalent to multiplying polynomials of coefficients"], answer: "D" },
  { id: 55, topic: "Convolution", question: "The matrix method for convolution is useful because it transforms convolution into", options: ["A. a determinant problem", "B. a complex exponential", "C. a recursive step", "D. a matrix-vector product"], answer: "D" },
  { id: 56, topic: "Convolution", question: "In a causal system, the convolution sum involves", options: ["A. only zero samples", "B. no delays", "C. future output samples only", "D. present and past input samples only"], answer: "D" },
  { id: 57, topic: "Convolution", question: "A finite-duration output from finite inputs and finite impulse response is expected for", options: ["A. only nonlinear systems", "B. all IIR systems", "C. only analog filters", "D. FIR systems"], answer: "D" },
  { id: 58, topic: "Convolution", question: "The output index range for convolution begins at", options: ["A. the sum of the first nonzero indices", "B. the number of poles", "C. always 1", "D. always 0"], answer: "A" },
  { id: 59, topic: "Convolution", question: "Convolution is central because it links the time-domain input with the", options: ["A. system impulse response", "B. the unit circle", "C. the z-plane radius", "D. the ROC shape"], answer: "A" },
  { id: 60, topic: "Convolution", question: "The lecture also used convolution to compute the output of a system to", options: ["A. a DFT vector only", "B. a pole-zero plot", "C. a step input", "D. a MATLAB command only"], answer: "C" },
  { id: 61, topic: "Convolution", question: "The response of an LTI system to e^{jωn} can also be found using", options: ["A. convolution", "B. only the DFT", "C. only correlation", "D. only matrix inversion"], answer: "A" },
  { id: 62, topic: "Convolution", question: "Convolution of two sequences is linear in each argument, which means it is", options: ["A. nonlinear", "B. distributive", "C. anti-commutative", "D. periodic"], answer: "B" },
  { id: 63, topic: "Convolution", question: "In graphical convolution, the overlapping area contributes to", options: ["A. the pole radius", "B. the sampling frequency", "C. the output sample value", "D. the ROC boundary"], answer: "C" },
  { id: 64, topic: "Convolution", question: "The lecture’s 'remember' note for convolution is that the system response depends on", options: ["A. the DFT length only", "B. the overlap between x[n] and h[n]", "C. the Nyquist rate only", "D. the pole-zero plot only"], answer: "B" },
  { id: 65, topic: "Convolution", question: "Convolution may be used to verify a result computed by", options: ["A. sampling only", "B. color coding", "C. alias cancellation", "D. algebraic methods"], answer: "D" },
  { id: 66, topic: "Convolution", question: "The step response of the example IIR system can be obtained from", options: ["A. h[n] - u[n]", "B. h[n] * u[n]", "C. h[n] / u[n]", "D. h[n] + u[n]"], answer: "B" },
  { id: 67, topic: "Convolution", question: "In the lecture, a second example used convolution as", options: ["A. a pole-placement method", "B. a direct-summation method", "C. a frequency warping method", "D. a matrix inversion only"], answer: "B" },
  { id: 68, topic: "Convolution", question: "A convolution sum is usually written using a dummy index such as", options: ["A. k", "B. ω", "C. N", "D. z"], answer: "A" },
  { id: 69, topic: "Convolution", question: "For two real sequences, the convolution result is also", options: ["A. always zero", "B. real", "C. always periodic", "D. always complex"], answer: "B" },
  { id: 70, topic: "Convolution", question: "The output length after discrete convolution is determined by", options: ["A. the ROC", "B. the support lengths of the input sequences", "C. the sampling interval", "D. the number of poles"], answer: "B" },

  // --- LTI Systems & DTFT Basics ---
  { id: 71, topic: "LTI Systems & DTFT Basics", question: "The response of an LTI system to e^{jω0 n} is", options: ["A. a different frequency", "B. always zero", "C. a scaled complex exponential of the same frequency", "D. a time-varying polynomial"], answer: "C" },
  { id: 72, topic: "LTI Systems & DTFT Basics", question: "In the lecture, H(ω) is described as the", options: ["A. unit step response", "B. z-transform ratio", "C. frequency response", "D. impulse response"], answer: "C" },
  { id: 73, topic: "LTI Systems & DTFT Basics", question: "Complex exponentials are eigenfunctions of", options: ["A. nonlinear systems only", "B. LTI systems", "C. random processes only", "D. sampled-data systems only"], answer: "B" },
  { id: 74, topic: "LTI Systems & DTFT Basics", question: "The eigenvalue corresponding to e^{jωn} for an LTI system is", options: ["A. ROC", "B. x[n]", "C. h[n]", "D. H(ω)"], answer: "D" },
  { id: 75, topic: "LTI Systems & DTFT Basics", question: "If x[n] = cos(ω0 n), the output of an LTI system is generally a cosine with", options: ["A. always zero", "B. no change in frequency but arbitrary time shift only", "C. scaled magnitude and phase shift", "D. a completely different frequency"], answer: "C" },
  { id: 76, topic: "LTI Systems & DTFT Basics", question: "The DTFT of x[n] is defined as", options: ["A. X(ω)=Σ x[n]e^{-jωn}", "B. X(ω)=Σ x[n]e^{jωn}", "C. X(ω)=x[n]u[n]", "D. X(ω)=h[n]z^{-1}"], answer: "A" },
  { id: 77, topic: "LTI Systems & DTFT Basics", question: "A sufficient condition for DTFT existence is that x[n] be", options: ["A. periodic", "B. real and positive", "C. absolutely summable", "D. even"], answer: "C" },
  { id: 78, topic: "LTI Systems & DTFT Basics", question: "The inverse DTFT reconstructs x[n] from", options: ["A. z-plane", "B. ROC", "C. DFT bins", "D. X(ω)"], answer: "D" },
  { id: 79, topic: "LTI Systems & DTFT Basics", question: "The DTFT is", options: ["A. periodic with π only", "B. periodic in ω with period 2π", "C. periodic with 4π only", "D. aperiodic"], answer: "B" },
  { id: 80, topic: "LTI Systems & DTFT Basics", question: "The DTFT of δ[n] is", options: ["A. 0", "B. 1", "C. δ[ω]", "D. e^{-jω}"], answer: "B" },
  { id: 81, topic: "LTI Systems & DTFT Basics", question: "The DTFT of δ[n-n0] is", options: ["A. e^{-jω n0}", "B. e^{jω n0}", "C. 1/n0", "D. ωn0"], answer: "A" },
  { id: 82, topic: "LTI Systems & DTFT Basics", question: "A moving-average 3-tap impulse response in the lecture had the form", options: ["A. δ[n]+δ[n-2]", "B. u[n]-u[n-1]", "C. δ[n-1]-δ[n+1]", "D. δ[n+1]+δ[n]+δ[n-1]"], answer: "D" },
  { id: 83, topic: "LTI Systems & DTFT Basics", question: "The DTFT of δ[n+1]+δ[n]+δ[n-1] equals", options: ["A. e^{jω}-1-e^{-jω}", "B. e^{jω}+1+e^{-jω}", "C. 1+ω+ω^2", "D. cos(ω)/3"], answer: "B" },
  { id: 84, topic: "LTI Systems & DTFT Basics", question: "For the above 3-tap moving average, H(ω) can be written as", options: ["A. 2sin(ω)", "B. 1 - 2cos(ω)", "C. 1 + 2cos(ω)", "D. e^{jω^2}"], answer: "C" },
  { id: 85, topic: "LTI Systems & DTFT Basics", question: "The lecture notes mention that the DTFT may still exist even when a signal is not absolutely summable, for example", options: ["A. only white noise", "B. only a Gaussian", "C. a unit step or a constant", "D. only a finite pulse"], answer: "C" },
  { id: 86, topic: "LTI Systems & DTFT Basics", question: "Gibbs phenomenon is associated with", options: ["A. time-shift invariance", "B. discontinuities in the frequency domain", "C. noise cancellation", "D. pole-zero plotting"], answer: "B" },
  { id: 87, topic: "LTI Systems & DTFT Basics", question: "A signal with power spectral density concentrated near zero is", options: ["A. impulse-like", "B. band-stop", "C. low-frequency", "D. high-frequency"], answer: "C" },
  { id: 88, topic: "LTI Systems & DTFT Basics", question: "A signal with power spectral density concentrated at mid-range frequencies is", options: ["A. wideband only", "B. DC-only", "C. periodic only", "D. band-pass"], answer: "D" },
  { id: 89, topic: "LTI Systems & DTFT Basics", question: "Bandwidth is the range over which power spectral density is", options: ["A. concentrated", "B. undefined", "C. always constant", "D. zero everywhere"], answer: "A" },
  { id: 90, topic: "LTI Systems & DTFT Basics", question: "A band-pass signal is narrow-band when its bandwidth is", options: ["A. larger than its center frequency", "B. purely negative", "C. small relative to its center frequency", "D. equal to zero always"], answer: "C" },
  { id: 91, topic: "LTI Systems & DTFT Basics", question: "The lecture compares FS, FT and DTFT by noting that DTFT is used for", options: ["A. only continuous-time periodic signals", "B. only analog nonperiodic signals", "C. only random matrices", "D. discrete-time signals"], answer: "D" },
  { id: 92, topic: "LTI Systems & DTFT Basics", question: "The ideal lowpass filter H(ω) equals 1 in the", options: ["A. time domain", "B. passband", "C. z-plane", "D. stopband"], answer: "B" },
  { id: 93, topic: "LTI Systems & DTFT Basics", question: "The inverse DTFT of an ideal lowpass filter has a time-domain shape related to", options: ["A. a delta train", "B. a polynomial only", "C. sinc", "D. exponential growth"], answer: "C" },
  { id: 94, topic: "LTI Systems & DTFT Basics", question: "If x[n] is finite-length, its DTFT is typically", options: ["A. undefined always", "B. continuous in ω", "C. periodic with period 1", "D. discrete in ω always"], answer: "B" },
  { id: 95, topic: "LTI Systems & DTFT Basics", question: "The lecture’s orthogonality of complex exponentials is a motivation for", options: ["A. Fourier transforms", "B. feedback loops", "C. sampling theorem only", "D. pole-zero plots"], answer: "A" },
  { id: 96, topic: "LTI Systems & DTFT Basics", question: "A cosine input to an LTI system can be analyzed using", options: ["A. only a step response", "B. only time reversal", "C. complex exponentials", "D. only the z-transform ROC"], answer: "C" },
  { id: 97, topic: "LTI Systems & DTFT Basics", question: "The output y[n]=|H(ω0)|cos(ω0 n + ∠H(ω0)) shows that a cosine input experiences", options: ["A. magnitude scaling and phase shift", "B. frequency doubling", "C. amplitude clipping only", "D. time reversal only"], answer: "A" },
  { id: 98, topic: "LTI Systems & DTFT Basics", question: "A non-causal moving-average filter in the lecture was described as", options: ["A. always recursive", "B. simple and symmetric", "C. unstable by definition", "D. feedback-only"], answer: "B" },
  { id: 99, topic: "LTI Systems & DTFT Basics", question: "The DTFT exists for x[n]=u[n] only in the strict absolute-summability sense?", options: ["A. No, because it is periodic", "B. Yes, because it is finite-length", "C. Yes, always absolutely summable", "D. No, it is an example where DTFT may still be discussed in the generalized sense"], answer: "D" },
  { id: 100, topic: "LTI Systems & DTFT Basics", question: "A key reason the DTFT is useful is that it represents signals as", options: ["A. a product of poles", "B. a set of zeros only", "C. a matrix determinant", "D. a sum of complex exponentials"], answer: "D" },
  { id: 101, topic: "LTI Systems & DTFT Basics", question: "The frequency response H(ω) depends on", options: ["A. the FFT length only", "B. the impulse response h[n]", "C. the DFT index only", "D. the ROC only"], answer: "B" },
  { id: 102, topic: "LTI Systems & DTFT Basics", question: "If H(ω0)=0, then the response to e^{jω0 n} is", options: ["A. shifted in time only", "B. amplified", "C. unchanged", "D. zero"], answer: "D" },
  { id: 103, topic: "LTI Systems & DTFT Basics", question: "If H(ω0) is purely real and positive, then the output phase shift is", options: ["A. π/2", "B. undefined", "C. π", "D. 0"], answer: "D" },
  { id: 104, topic: "LTI Systems & DTFT Basics", question: "If H(ω0) has magnitude less than 1, the input component at ω0 is", options: ["A. shifted to DC", "B. reversed in time", "C. attenuated", "D. amplified"], answer: "C" },
  { id: 105, topic: "LTI Systems & DTFT Basics", question: "The lecture’s 'important sequences and their transforms' section belongs to", options: ["A. DFT implementation only", "B. filter design only", "C. ROC analysis only", "D. DTFT basics"], answer: "D" },
  { id: 106, topic: "LTI Systems & DTFT Basics", question: "A centered symmetric pulse in time typically yields a DTFT that is", options: ["A. random", "B. imaginary and odd", "C. constant", "D. real and even"], answer: "D" },
  { id: 107, topic: "LTI Systems & DTFT Basics", question: "The DTFT of a real even sequence is", options: ["A. imaginary and odd", "B. real and even", "C. undefined", "D. complex and periodic"], answer: "B" },
  { id: 108, topic: "LTI Systems & DTFT Basics", question: "The DTFT of a real odd sequence is", options: ["A. imaginary and odd", "B. nonperiodic", "C. real and even", "D. always zero"], answer: "A" },
  { id: 109, topic: "LTI Systems & DTFT Basics", question: "The lecture states that DTFT of sequences like constant and unit step may exist even when they are not", options: ["A. square summable", "B. periodic", "C. finite length", "D. causal"], answer: "A" },
  { id: 110, topic: "LTI Systems & DTFT Basics", question: "The inverse DTFT integral runs over", options: ["A. the ROC only", "B. −π to π (or equivalently any 2π interval)", "C. the z-plane radius only", "D. 0 to 1 only"], answer: "B" },

  // --- Z-Transform & ROC ---
  { id: 111, topic: "Z-Transform & ROC", question: "The bilateral z-transform is defined as", options: ["A. H(z)=Σ h[n]n^{-1}", "B. H(z)=Σ h[n]e^{-jωn}", "C. H(z)=Σ h[n]z^{-n}", "D. H(z)=∫ h(t)dt"], answer: "C" },
  { id: 112, topic: "Z-Transform & ROC", question: "The set of z values for which H(z) exists is called the", options: ["A. passband", "B. region of convergence", "C. unit circle", "D. eigenvalue set"], answer: "B" },
  { id: 113, topic: "Z-Transform & ROC", question: "A unilateral z-transform is mainly used when the sequence is", options: ["A. imaginary", "B. causal", "C. random", "D. periodic"], answer: "B" },
  { id: 114, topic: "Z-Transform & ROC", question: "The z-plane is the complex plane of the variable", options: ["A. z", "B. k", "C. n", "D. ω"], answer: "A" },
  { id: 115, topic: "Z-Transform & ROC", question: "A pole is a value of z where H(z)", options: ["A. equals 1", "B. becomes zero", "C. is purely imaginary only", "D. becomes unbounded"], answer: "D" },
  { id: 116, topic: "Z-Transform & ROC", question: "A zero is a value of z where H(z)", options: ["A. equals the ROC", "B. equals zero", "C. is outside the unit circle only", "D. becomes unbounded"], answer: "B" },
  { id: 117, topic: "Z-Transform & ROC", question: "Poles and zeros are collectively called", options: ["A. bins", "B. samples", "C. singularities", "D. periods"], answer: "C" },
  { id: 118, topic: "Z-Transform & ROC", question: "For h[n]=a^n u[n], the z-transform is", options: ["A. 1/(1+a z^{-1})", "B. 1/(1-a z^{-1})", "C. 1+a z^{-1}", "D. a/(1-z^{-1})"], answer: "B" },
  { id: 119, topic: "Z-Transform & ROC", question: "For h[n]=a^n u[n], the ROC is", options: ["A. all z except 0", "B. only the unit circle", "C. |z|>|a|", "D. |z|<|a|"], answer: "C" },
  { id: 120, topic: "Z-Transform & ROC", question: "For a right-sided sequence, the ROC extends from", options: ["A. the outermost pole to infinity", "B. −∞ to the smallest zero", "C. zero to the innermost pole", "D. the unit circle to the origin"], answer: "A" },
  { id: 121, topic: "Z-Transform & ROC", question: "For a left-sided sequence, the ROC extends from", options: ["A. the innermost pole to zero", "B. only outside the unit circle", "C. the largest zero to infinity", "D. the outermost pole to infinity"], answer: "A" },
  { id: 122, topic: "Z-Transform & ROC", question: "The ROC cannot include a", options: ["A. delay", "B. zero", "C. finite coefficient", "D. pole"], answer: "D" },
  { id: 123, topic: "Z-Transform & ROC", question: "The ROC may include a", options: ["A. feedback term", "B. singularity only", "C. pole", "D. zero"], answer: "D" },
  { id: 124, topic: "Z-Transform & ROC", question: "A stable right-sided system must have all poles", options: ["A. outside the unit circle", "B. inside the unit circle", "C. on the imaginary axis only", "D. at z=0 only"], answer: "B" },
  { id: 125, topic: "Z-Transform & ROC", question: "If the ROC includes the unit circle, then the DTFT", options: ["A. exists", "B. is always causal", "C. does not exist", "D. must be zero"], answer: "A" },
  { id: 126, topic: "Z-Transform & ROC", question: "If the ROC does not include the unit circle, the DTFT", options: ["A. always equals 1", "B. becomes a DFT", "C. turns into a step function", "D. does not exist in the usual sense"], answer: "D" },
  { id: 127, topic: "Z-Transform & ROC", question: "For a two-sided sequence, the ROC is usually an", options: ["A. line segment", "B. entire plane", "C. single point", "D. annulus"], answer: "D" },
  { id: 128, topic: "Z-Transform & ROC", question: "A two-sided sequence's ROC is bounded by", options: ["A. one zero and one pole only", "B. two zeros only", "C. two adjacent poles", "D. the unit circle only"], answer: "C" },
  { id: 129, topic: "Z-Transform & ROC", question: "The lecture’s example x[n]=(1/2)^n u[n] + 2.2^n u[n] was used to show a", options: ["A. noncausal impulse", "B. left-sided sequence", "C. right-sided sequence", "D. purely periodic sequence"], answer: "C" },
  { id: 130, topic: "Z-Transform & ROC", question: "For x[n]=(1/2)^n u[n] + 2.2^n u[n], the ROC is", options: ["A. all z", "B. |z|>2.2", "C. |z|<1/2", "D. 1/2<|z|<2.2"], answer: "B" },
  { id: 131, topic: "Z-Transform & ROC", question: "For x[n]=-(1/2)^n u[-n-1] - 2.2^n u[-n-1], the ROC is", options: ["A. |z|<1/2", "B. |z|>2.2", "C. 1/2<|z|<2.2", "D. all z except 0"], answer: "A" },
  { id: 132, topic: "Z-Transform & ROC", question: "A causal LTI system is typically represented by a", options: ["A. two-sided impulse response", "B. nonperiodic cosine", "C. left-sided impulse response", "D. right-sided impulse response"], answer: "D" },
  { id: 133, topic: "Z-Transform & ROC", question: "The z-transform of δ[n-n0] is", options: ["A. 1-z^{-n0}", "B. z^{-n0}", "C. n0 z", "D. z^{n0}"], answer: "B" },
  { id: 134, topic: "Z-Transform & ROC", question: "In the lecture, H(z) can often be expressed as a ratio of", options: ["A. a sine and a cosine", "B. two exponentials only", "C. two polynomials", "D. an integral and derivative"], answer: "C" },
  { id: 135, topic: "Z-Transform & ROC", question: "When desired, H(z) may be written using powers of", options: ["A. n only", "B. t only", "C. z^{-1} or z", "D. ω only"], answer: "C" },
  { id: 136, topic: "Z-Transform & ROC", question: "To write H(z) in powers of z, we multiply numerator and denominator by", options: ["A. the sampling frequency", "B. jω", "C. the ROC radius", "D. a suitable power of z"], answer: "D" },
  { id: 137, topic: "Z-Transform & ROC", question: "If a system is stable and causal, then the ROC must include", options: ["A. only infinity", "B. only the origin", "C. the unit circle and extend outward", "D. no poles"], answer: "C" },
  { id: 138, topic: "Z-Transform & ROC", question: "For a right-sided stable system, poles must be", options: ["A. on the unit circle", "B. inside the unit circle", "C. outside the unit circle", "D. on the real axis only"], answer: "B" },
  { id: 139, topic: "Z-Transform & ROC", question: "For a left-sided stable system, the ROC includes", options: ["A. only the origin always", "B. only positive frequencies", "C. only the zeros", "D. the unit circle if poles lie outside it"], answer: "D" },
  { id: 140, topic: "Z-Transform & ROC", question: "The lecture’s example with a = 1.25 showed that the sequence is", options: ["A. periodic", "B. always stable", "C. finite-length", "D. divergent"], answer: "D" },
  { id: 141, topic: "Z-Transform & ROC", question: "In the complex pole example h[n]=a^n cos(ω0 n)u[n], the poles are", options: ["A. real and repeated only", "B. zero and infinity", "C. all zeros", "D. a complex-conjugate pair"], answer: "D" },
  { id: 142, topic: "Z-Transform & ROC", question: "The magnitude of the pole radius in that example is", options: ["A. a", "B. ω0", "C. 2a", "D. π"], answer: "A" },
  { id: 143, topic: "Z-Transform & ROC", question: "If a<1 in the complex pole example, the impulse response is", options: ["A. decaying and convergent", "B. constant", "C. zero", "D. growing and divergent"], answer: "A" },
  { id: 144, topic: "Z-Transform & ROC", question: "If a>1 in the complex pole example, the response is", options: ["A. divergent", "B. periodic only", "C. linear phase", "D. stable"], answer: "A" },
  { id: 145, topic: "Z-Transform & ROC", question: "A pole-zero cancellation can turn a divergent sequence into a", options: ["A. periodic one", "B. pure DFT", "C. noncausal one", "D. convergent one"], answer: "D" },
  { id: 146, topic: "Z-Transform & ROC", question: "In the lecture, ROC does not include poles but can include", options: ["A. only the unit circle", "B. only the origin", "C. only imaginary parts", "D. zeros"], answer: "D" },
  { id: 147, topic: "Z-Transform & ROC", question: "A stable causal system has all poles with magnitude", options: ["A. = 1 only", "B. > 1", "C. less than 1", "D. equal to the number of zeros"], answer: "C" },
  { id: 148, topic: "Z-Transform & ROC", question: "For a right-sided sequence, the ROC is outside the outermost pole and includes", options: ["A. only zeros", "B. the origin", "C. the unit circle only if unstable", "D. infinity"], answer: "D" },
  { id: 149, topic: "Z-Transform & ROC", question: "For a left-sided sequence, the ROC is inside the innermost pole and includes", options: ["A. the origin", "B. infinity", "C. only the unit circle", "D. only positive frequency"], answer: "A" },
  { id: 150, topic: "Z-Transform & ROC", question: "The pair x[n]=(1/2)^n u[n] and x[n]=-(1/2)^n u[-n-1] demonstrate", options: ["A. the same DFT bins", "B. different ROCs for similar algebraic forms", "C. the same period", "D. the same step response"], answer: "B" },
  { id: 151, topic: "Z-Transform & ROC", question: "The z-transform is particularly useful because it can handle sequences for which the DTFT may not", options: ["A. be real", "B. exist in closed form", "C. be finite", "D. be causal"], answer: "B" },
  { id: 152, topic: "Z-Transform & ROC", question: "The lecture says z-transform is a modification of DTFT achieved by multiplying by", options: ["A. r^n", "B. z^n", "C. ω^n", "D. n^r"], answer: "A" },
  { id: 153, topic: "Z-Transform & ROC", question: "The variable r in the modified transform is", options: ["A. a complex pole", "B. a frequency sample", "C. an index k", "D. a positive real constant"], answer: "D" },
  { id: 154, topic: "Z-Transform & ROC", question: "The z-transform can be viewed as evaluating the transformed sequence on the complex", options: ["A. sample index", "B. time axis", "C. frequency bins", "D. plane"], answer: "D" },
  { id: 155, topic: "Z-Transform & ROC", question: "The unit circle in z-plane is used because it corresponds to", options: ["A. the DFT length", "B. the impulse response", "C. the DTFT", "D. the time delay"], answer: "C" },
  { id: 156, topic: "Z-Transform & ROC", question: "In the lecture's ROC discussion, a right-sided sequence with poles inside the unit circle is", options: ["A. never transformable", "B. always unstable", "C. always noncausal", "D. potentially stable"], answer: "D" },
  { id: 157, topic: "Z-Transform & ROC", question: "For a two-sided sequence with no ROC overlap, the z-transform", options: ["A. becomes FIR", "B. does not exist", "C. turns into a cosine", "D. equals 1"], answer: "B" },
  { id: 158, topic: "Z-Transform & ROC", question: "If poles are at 1/2 and 2 with respective one-sided pieces, the common ROC may be", options: ["A. only z=0", "B. the whole plane", "C. empty", "D. the unit circle"], answer: "C" },
  { id: 159, topic: "Z-Transform & ROC", question: "The z-transform of a finite-length sequence is typically", options: ["A. always periodic", "B. always imaginary", "C. a polynomial ratio", "D. always infinite"], answer: "C" },
  { id: 160, topic: "Z-Transform & ROC", question: "An impulse at n=n0 corresponds to a", options: ["A. pole at infinity only", "B. advance factor z^{n0}", "C. delay factor z^{-n0}", "D. zero at origin only"], answer: "C" },
  { id: 161, topic: "Z-Transform & ROC", question: "The lecture uses pole-zero plots to show system", options: ["A. singularities", "B. convolution length only", "C. time waveforms", "D. sampling rate only"], answer: "A" },
  { id: 162, topic: "Z-Transform & ROC", question: "The region of convergence for a causal system is usually", options: ["A. a line through the origin", "B. only the unit circle", "C. a connected region outside the outermost pole", "D. inside the innermost zero"], answer: "C" },
  { id: 163, topic: "Z-Transform & ROC", question: "A ROC that is a disk around the origin typically indicates a", options: ["A. FIR with zero delay", "B. left-sided sequence", "C. DFT periodicity", "D. right-sided sequence"], answer: "B" },
  { id: 164, topic: "Z-Transform & ROC", question: "The inverse z-transform can be found by", options: ["A. aliasing", "B. downsampling", "C. windowing", "D. partial fraction expansion"], answer: "D" },
  { id: 165, topic: "Z-Transform & ROC", question: "The inverse z-transform integral is usually avoided by using", options: ["A. histograms", "B. the unit circle only", "C. FFT only", "D. algebraic decomposition"], answer: "D" },
  { id: 166, topic: "Z-Transform & ROC", question: "A proper rational function has numerator order", options: ["A. equal to denominator order always", "B. equal to zero only", "C. less than denominator order", "D. greater than denominator order"], answer: "C" },
  { id: 167, topic: "Z-Transform & ROC", question: "If H(z) is improper, we first use", options: ["A. windowing", "B. pole reflection", "C. FFT", "D. long division"], answer: "D" },
  { id: 168, topic: "Z-Transform & ROC", question: "Distinct real poles are handled in inverse z-transform using", options: ["A. orthogonality", "B. partial fractions", "C. sampling theorem", "D. bilinear transform"], answer: "B" },
  { id: 169, topic: "Z-Transform & ROC", question: "Repeated poles often produce time-domain terms multiplied by", options: ["A. δ[n]", "B. e^{jω}", "C. n^m", "D. sin(n^2)"], answer: "C" },
  { id: 170, topic: "Z-Transform & ROC", question: "Complex conjugate poles in inverse z-transform often give", options: ["A. pure steps", "B. damped sinusoids", "C. random noise", "D. constant DC only"], answer: "B" },
  { id: 171, topic: "Z-Transform & ROC", question: "The sequence associated with 1/(1-az^{-1}) and ROC |z|>|a| is", options: ["A. -a^n u[-n-1]", "B. u[n-1]", "C. δ[n]", "D. a^n u[n]"], answer: "D" },
  { id: 172, topic: "Z-Transform & ROC", question: "The sequence associated with 1/(1-az^{-1}) and ROC |z|<|a| is", options: ["A. -a^n u[-n-1]", "B. δ[n-n0]", "C. a^n u[n]", "D. cos(ωn)"], answer: "A" },
  { id: 173, topic: "Z-Transform & ROC", question: "The lecture’s Example 3 shows that changing the ROC can change the", options: ["A. sampling frequency", "B. time-domain sequence", "C. DFT length", "D. numerator polynomial only"], answer: "B" },
  { id: 174, topic: "Z-Transform & ROC", question: "For inverse z-transform, the ROC is essential because it determines", options: ["A. the FFT algorithm", "B. the filter order only", "C. the window function", "D. whether the signal is right- or left-sided"], answer: "D" },
  { id: 175, topic: "Z-Transform & ROC", question: "If a pole-zero cancellation occurs, the resulting time-domain sequence may become", options: ["A. necessarily unstable", "B. decaying", "C. purely periodic", "D. nonexistent always"], answer: "B" },
  { id: 176, topic: "Z-Transform & ROC", question: "A stable system with z-transform H(z) should have its ROC", options: ["A. contain no poles and no zeros", "B. be only at infinity", "C. include the unit circle", "D. exclude all zeros"], answer: "C" },
  { id: 177, topic: "Z-Transform & ROC", question: "The lecture’s improper rational example starts by separating H(z) into", options: ["A. DTFT and DFT parts", "B. poles and zeros only", "C. delay and advance only", "D. direct terms and a proper rational part"], answer: "D" },
  { id: 178, topic: "Z-Transform & ROC", question: "If H(z)=1 + 0.4z^{-1} - 2.2z^{-2} + 0.8z^{-3} over a denominator, the inverse transform is found by", options: ["A. zero-padding only", "B. windowing only", "C. graphical convolution only", "D. long division and partial fractions"], answer: "D" },
  { id: 179, topic: "Z-Transform & ROC", question: "The inverse z-transform of a rational function is often obtained by inspecting terms of the form", options: ["A. e^{jω}", "B. δ(ω)", "C. z^{n}", "D. 1/(1-az^{-1})"], answer: "D" },
  { id: 180, topic: "Z-Transform & ROC", question: "A repeated pole at z=a of multiplicity 2 typically corresponds to a time term proportional to", options: ["A. n a^n u[n]", "B. δ[n-n0]", "C. cos(ωn)", "D. a^n u[n]/n"], answer: "A" },

  // --- Inverse Z-Transform ---
  { id: 181, topic: "Inverse Z-Transform", question: "A repeated pole at z=a of multiplicity 3 typically corresponds to terms involving", options: ["A. only u[n]", "B. only a constant", "C. only δ[n]", "D. n^2 a^n u[n]"], answer: "D" },
  { id: 182, topic: "Inverse Z-Transform", question: "The lecture's pole-zero plot example with H(0)=8 uses the fact that", options: ["A. the ROC alone fixes the phase", "B. the step response fixes the zeros", "C. the DFT index fixes the poles", "D. the DC gain fixes the scale"], answer: "D" },
  { id: 183, topic: "Inverse Z-Transform", question: "When the ROC is between two poles, the corresponding sequence is usually", options: ["A. always causal", "B. two-sided", "C. necessarily FIR", "D. always periodic"], answer: "B" },
  { id: 184, topic: "Inverse Z-Transform", question: "The inverse transform for complex poles often gives terms of the form", options: ["A. n^a", "B. z^{-n} only", "C. a^n cos(ω0 n)u[n]", "D. δ[n]+u[n]"], answer: "C" },
  { id: 185, topic: "Inverse Z-Transform", question: "The z-transform pair of a shifted impulse δ[n-n0] is useful for", options: ["A. delay analysis", "B. alias removal", "C. pole reflection", "D. passband shaping"], answer: "A" },
  { id: 186, topic: "Inverse Z-Transform", question: "A factor z^{-1} in H(z) corresponds to a", options: ["A. frequency doubling", "B. one-sample delay", "C. one-sample advance", "D. gain of 0 dB"], answer: "B" },
  { id: 187, topic: "Inverse Z-Transform", question: "A factor z^{+1} in H(z) corresponds to a", options: ["A. one-sample advance", "B. one-sample delay", "C. two-sample delay", "D. no time shift"], answer: "A" },
  { id: 188, topic: "Inverse Z-Transform", question: "The lecture emphasized that partial fraction expansion is easiest when poles are", options: ["A. all complex and repeated", "B. all zeros only", "C. all on the unit circle", "D. simple and distinct"], answer: "D" },
  { id: 189, topic: "Inverse Z-Transform", question: "The inverse z-transform of a sum is the sum of the", options: ["A. poles", "B. ROCs", "C. zeros", "D. inverse transforms"], answer: "D" },
  { id: 190, topic: "Inverse Z-Transform", question: "The inverse z-transform can be checked by", options: ["A. re-transforming the result", "B. plotting a histogram", "C. changing the sampling rate", "D. taking the DFT only"], answer: "A" },
  { id: 191, topic: "Inverse Z-Transform", question: "In causal sequences, the ROC usually lies", options: ["A. exactly on the unit circle", "B. only at z=0", "C. outside all poles", "D. inside all poles"], answer: "C" },
  { id: 192, topic: "Inverse Z-Transform", question: "In anti-causal sequences, the ROC usually lies", options: ["A. only at infinity", "B. only on the unit circle", "C. outside all poles", "D. inside all poles"], answer: "D" },
  { id: 193, topic: "Inverse Z-Transform", question: "The lecture notes indicate that H(z) may be written in powers of z^{-1} or", options: ["A. ω", "B. k", "C. n", "D. z"], answer: "D" },
  { id: 194, topic: "Inverse Z-Transform", question: "Long division is required when the numerator degree is not lower than the denominator degree after expressing H(z) in", options: ["A. powers of z^{-1}", "B. powers of ω", "C. powers of n", "D. powers of time t"], answer: "A" },

  // --- DFT & Frequency Concepts ---
  { id: 195, topic: "DFT & Frequency Concepts", question: "The DFT converts a finite discrete-time sequence into", options: ["A. a discrete-frequency sequence", "B. a pole-zero map", "C. a continuous-time signal", "D. an ROC"], answer: "A" },
  { id: 196, topic: "DFT & Frequency Concepts", question: "The input length to the DFT in the lecture is typically", options: ["A. ω", "B. 2π", "C. z", "D. L"], answer: "D" },
  { id: 197, topic: "DFT & Frequency Concepts", question: "The frequency-domain DFT length is usually denoted by", options: ["A. R", "B. M", "C. N", "D. T"], answer: "C" },
  { id: 198, topic: "DFT & Frequency Concepts", question: "For DFT, the number of frequency samples is", options: ["A. always zero", "B. always infinite", "C. always less than L", "D. equal to N"], answer: "D" },
  { id: 199, topic: "DFT & Frequency Concepts", question: "A major reason DFT is practical is that it can be computed efficiently by", options: ["A. pole-zero cancellation", "B. ROC analysis", "C. partial fraction expansion", "D. FFT"], answer: "D" },
  { id: 200, topic: "DFT & Frequency Concepts", question: "The DFT is widely used in", options: ["A. only causal feedback design", "B. spectral analysis", "C. only analog rectification", "D. only step response analysis"], answer: "B" },
  { id: 201, topic: "DFT & Frequency Concepts", question: "In the lecture, the DFT of x[n]=1 for 0<=n<=L-1 is a", options: ["A. delta function", "B. Fourier sine integral", "C. geometric series", "D. Gaussian integral"], answer: "C" },
  { id: 202, topic: "DFT & Frequency Concepts", question: "For x[n]={0,1,2,3}, the DFT is obtained by summing x[n]e^{-j2πnk/N}", options: ["A. directly", "B. through convolution only", "C. through z-plane poles only", "D. through ROC"], answer: "A" },
  { id: 203, topic: "DFT & Frequency Concepts", question: "The DFT is especially suitable for data stored in", options: ["A. ideal impulses only", "B. continuous-time oscillators only", "C. computers", "D. analog filters only"], answer: "C" },
  { id: 204, topic: "DFT & Frequency Concepts", question: "Compared with DTFT, the DFT is", options: ["A. always unstable", "B. continuous in frequency", "C. nonperiodic", "D. discrete in frequency"], answer: "D" },
  { id: 205, topic: "DFT & Frequency Concepts", question: "The FFT is an algorithm used to", options: ["A. compute the DFT efficiently", "B. invert poles", "C. design analog filters", "D. compute the ROC"], answer: "A" },
  { id: 206, topic: "DFT & Frequency Concepts", question: "The lecture notes mention DFT applications in", options: ["A. only image cropping", "B. only pole placement", "C. compression and PDEs", "D. only step responses"], answer: "C" },
  { id: 207, topic: "DFT & Frequency Concepts", question: "If x[n] has length L and N>=L, then the DFT frequency domain has", options: ["A. an infinite number of samples", "B. one sample", "C. L samples only", "D. N samples"], answer: "D" },
  { id: 208, topic: "DFT & Frequency Concepts", question: "The DFT basis functions are", options: ["A. impulses only", "B. complex exponentials", "C. step functions", "D. polynomials only"], answer: "B" },
  { id: 209, topic: "DFT & Frequency Concepts", question: "A key limitation of the DFT is that it suffers from", options: ["A. too many computations without FFT", "B. no inverse", "C. no frequency resolution", "D. no periodicity"], answer: "A" },
  { id: 210, topic: "DFT & Frequency Concepts", question: "A signal whose power spectral density is concentrated around zero is called", options: ["A. wideband", "B. high-frequency", "C. low-frequency", "D. band-stop"], answer: "C" },
  { id: 211, topic: "DFT & Frequency Concepts", question: "A signal concentrated at high frequencies is called", options: ["A. causal", "B. time-domain", "C. low-frequency", "D. high-frequency"], answer: "D" },
  { id: 212, topic: "DFT & Frequency Concepts", question: "A band-pass signal is concentrated at", options: ["A. only DC", "B. only zero frequency", "C. mid-range frequencies", "D. only the unit circle"], answer: "C" },
  { id: 213, topic: "DFT & Frequency Concepts", question: "The bandwidth of a signal is the range where power spectral density is", options: ["A. infinite only", "B. exactly zero", "C. random", "D. concentrated"], answer: "D" },

  // --- Filter Architectures ---
  { id: 214, topic: "Filter Architectures", question: "In signal-flow graphs, branches are", options: ["A. circular only", "B. unidirectional", "C. bidirectional always", "D. randomly directed"], answer: "B" },
  { id: 215, topic: "Filter Architectures", question: "An arrow on a branch indicates the", options: ["A. ROC boundary", "B. flow direction of information", "C. pole location", "D. Nyquist frequency"], answer: "B" },
  { id: 216, topic: "Filter Architectures", question: "In linear signal-flow graphs, a branch may perform multiplication by", options: ["A. a constant", "B. an ROC", "C. a Laplace transform", "D. the DFT"], answer: "A" },
  { id: 217, topic: "Filter Architectures", question: "A unit delay is represented by", options: ["A. 1/z^{-2}", "B. e^{jω}", "C. z", "D. z^{-1}"], answer: "D" },
  { id: 218, topic: "Filter Architectures", question: "Multiple-unit delay is formed by", options: ["A. taking the DFT", "B. adding poles", "C. placing zeros", "D. concatenating single delays"], answer: "D" },
  { id: 219, topic: "Filter Architectures", question: "The canonical filter architecture is also called the", options: ["A. periodic form", "B. frequency-sampling form", "C. direct form", "D. inverse form"], answer: "C" },
  { id: 220, topic: "Filter Architectures", question: "The transposed canonical form is obtained by", options: ["A. reversing signal paths and swapping input/output variables", "B. recomputing the DFT", "C. moving zeros to infinity", "D. removing feedback"], answer: "A" },
  { id: 221, topic: "Filter Architectures", question: "The canonical and transposed filters have", options: ["A. identical system functions", "B. different ROC by default", "C. different frequencies", "D. different pole sets"], answer: "A" },
  { id: 222, topic: "Filter Architectures", question: "In hardware, transposed architecture can improve throughput by reducing the critical path to", options: ["A. one zero", "B. two multipliers", "C. one pole", "D. two adder delays"], answer: "D" },
  { id: 223, topic: "Filter Architectures", question: "A cascade structure expresses H(z) as a product of", options: ["A. DFTs", "B. sections", "C. impulses", "D. sine waves"], answer: "B" },
  { id: 224, topic: "Filter Architectures", question: "A parallel structure expresses H(z) as a sum of", options: ["A. zeros only", "B. feedback loops only", "C. unit steps only", "D. sections"], answer: "D" },
  { id: 225, topic: "Filter Architectures", question: "For a causal filter, the total number of second-order sections is based on", options: ["A. the smaller of numerator and denominator orders", "B. the larger of numerator and denominator orders", "C. the sampling frequency only", "D. the ROC only"], answer: "B" },

  // --- Digital Filter Design ---
  { id: 226, topic: "Digital Filter Design", question: "A second-order IIR system can often be factored into", options: ["A. pure delays only", "B. biquad sections", "C. single impulses", "D. DFT bins"], answer: "B" },
  { id: 227, topic: "Digital Filter Design", question: "Windowing is an FIR design method that multiplies ideal coefficients by a", options: ["A. zero function", "B. ROC function", "C. window function", "D. pole function"], answer: "C" },
  { id: 228, topic: "Digital Filter Design", question: "The frequency sampling method designs FIR filters using", options: ["A. samples of the desired frequency response", "B. step-response measurement", "C. pole-zero cancellation", "D. matrix inversion only"], answer: "A" },
  { id: 229, topic: "Digital Filter Design", question: "The Parks-McClellan algorithm is an example of", options: ["A. optimal FIR design", "B. alias removal", "C. inverse Z-transform", "D. analog-to-digital conversion"], answer: "A" },
  { id: 230, topic: "Digital Filter Design", question: "Butterworth design provides a response that is", options: ["A. maximally rippled", "B. maximally flat in the passband", "C. purely linear phase", "D. noncausal"], answer: "B" },
  { id: 231, topic: "Digital Filter Design", question: "Chebyshev design allows a", options: ["A. sharper cutoff than Butterworth", "B. no ripples anywhere", "C. wider cutoff than all filters", "D. perfectly flat passband"], answer: "A" },
  { id: 232, topic: "Digital Filter Design", question: "Bessel design emphasizes", options: ["A. maximum passband ripple", "B. the smallest ROC", "C. largest stopband gain", "D. smooth phase response"], answer: "D" },
  { id: 233, topic: "Digital Filter Design", question: "Impulse invariance converts an analog filter to digital by", options: ["A. sampling the poles only", "B. sampling the zeros only", "C. windowing the DFT", "D. sampling the impulse response"], answer: "D" },
  { id: 234, topic: "Digital Filter Design", question: "Bilinear transformation maps the", options: ["A. s-plane to the z-plane", "B. time axis to the ROC", "C. DFT to the step response", "D. z-plane to the DFT bins"], answer: "A" },
  { id: 235, topic: "Digital Filter Design", question: "Matched Z-transform is a method under", options: ["A. DTFT inversion only", "B. IIR digital filter design", "C. FIR windowing only", "D. DFT computation"], answer: "B" },
  { id: 236, topic: "Digital Filter Design", question: "Pole-zero placement is a design method that sets", options: ["A. only window lengths", "B. only time shifts", "C. desired poles and zeros directly", "D. only sample times"], answer: "C" },
  { id: 237, topic: "Digital Filter Design", question: "An ideal digital filter is mostly theoretical because it often has", options: ["A. no poles", "B. infinite impulse response in the time domain", "C. no zeros", "D. no frequency response"], answer: "B" },
  { id: 238, topic: "Digital Filter Design", question: "An FIR filter is inherently", options: ["A. noncausal", "B. unstable", "C. stable", "D. periodic"], answer: "C" },
  { id: 239, topic: "Digital Filter Design", question: "FIR filters can be designed to have", options: ["A. only nonlinear phase", "B. linear phase", "C. random phase", "D. no phase"], answer: "B" },
  { id: 240, topic: "Digital Filter Design", question: "IIR filters can achieve a desired response with", options: ["A. only zeros", "B. more coefficients always", "C. no coefficients", "D. fewer coefficients than FIR filters"], answer: "D" },
  { id: 241, topic: "Digital Filter Design", question: "The notch filter example in the lecture was designed using", options: ["A. windowing only", "B. pole-zero placement", "C. DFT interpolation", "D. long division only"], answer: "B" },
  { id: 242, topic: "Digital Filter Design", question: "For the notch filter, the notch frequency was specified as", options: ["A. 50 Hz", "B. 500 Hz", "C. 5 Hz", "D. 100 Hz"], answer: "A" },
  { id: 243, topic: "Digital Filter Design", question: "The notch filter sampling frequency in the lecture example was", options: ["A. 1000 Hz", "B. 5 Hz", "C. 50 Hz", "D. 500 Hz"], answer: "D" },
  { id: 244, topic: "Digital Filter Design", question: "The 3 dB bandwidth around the notch frequency in the example was ±", options: ["A. 50 Hz", "B. 1 Hz", "C. 5 Hz", "D. 10 Hz"], answer: "C" },
  { id: 245, topic: "Digital Filter Design", question: "In the notch filter example, the notch frequency in radians/sample is computed from", options: ["A. f0/fs^2", "B. πf_s/f_0", "C. fs/2πf0", "D. 2πf0/fs"], answer: "D" },
  { id: 246, topic: "Digital Filter Design", question: "For a notch filter, zeros are typically placed", options: ["A. on the unit circle at the notch frequency", "B. at infinity only", "C. at the origin only", "D. on the ROC boundary"], answer: "A" },
  { id: 247, topic: "Digital Filter Design", question: "For a narrow notch, the poles are usually placed", options: ["A. at the origin only", "B. near the zeros but inside the unit circle", "C. far outside the unit circle", "D. exactly at the zeros"], answer: "B" },
  { id: 248, topic: "Digital Filter Design", question: "A cascade realization is often useful because it", options: ["A. changes the sampling rate", "B. eliminates the need for coefficients", "C. breaks a high-order filter into simpler sections", "D. removes all poles"], answer: "C" },
  { id: 249, topic: "Digital Filter Design", question: "A parallel realization is often useful because it", options: ["A. sums simpler partial fraction sections", "B. replaces time-domain samples", "C. converts to analog", "D. forces instability"], answer: "A" },
  { id: 250, topic: "Digital Filter Design", question: "Filter architecture study belongs to the broader topic of", options: ["A. image thresholding only", "B. continuous-time Fourier series only", "C. quantum filtering only", "D. digital signal processing implementation"], answer: "D" }

];

const topicsList = ["All", ...new Set(questions.map(q => q.topic))];

const topicColors = {
  "FIR and IIR Systems": "#4ade80",
  "Convolution": "#60a5fa",
  "LTI Systems & DTFT Basics": "#f472b6",
  "Z-Transform & ROC": "#fb923c",
  "Inverse Z-Transform": "#a78bfa",
  "DFT & Frequency Concepts": "#34d399",
  "Filter Architectures": "#fbbf24",
  "Digital Filter Design": "#f87171"
};

// State
let selectedTopic = "All";
let answers = {};
let submitted = false;
let currentPage = 0;
const PAGE_SIZE = 10;

// Derived State Functions
function getFilteredQuestions() {
  return selectedTopic === "All" ? questions : questions.filter(q => q.topic === selectedTopic);
}

function getTotalPages() {
  return Math.ceil(getFilteredQuestions().length / PAGE_SIZE);
}

function getPageQuestions() {
  const filtered = getFilteredQuestions();
  return filtered.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);
}

function getScore() {
  return getFilteredQuestions().filter(q => answers[q.id] === q.answer.charAt(0)).length;
}

// Render Functions
function renderScoreCard() {
  const scoreDisplay = document.getElementById("score-display");
  if (!submitted) {
    scoreDisplay.innerHTML = "";
    return;
  }

  const filteredLen = getFilteredQuestions().length;
  const score = getScore();
  const pct = Math.round((score / filteredLen) * 100);
  const grade = pct >= 90 ? "Excellent" : pct >= 75 ? "Good" : pct >= 60 ? "Pass" : "Needs Work";
  const gradeColor = pct >= 90 ? "#4ade80" : pct >= 75 ? "#60a5fa" : pct >= 60 ? "#fbbf24" : "#f87171";

  scoreDisplay.innerHTML = `
    <div class="score-card" style="border: 2px solid ${gradeColor}">
      <div class="score-pct" style="color: ${gradeColor}">${pct}%</div>
      <div class="score-grade" style="color: ${gradeColor}">${grade}</div>
      <div class="score-text">${score} / ${filteredLen} correct</div>
    </div>
  `;
}

function renderFilters() {
  const container = document.getElementById("filters-container");
  container.innerHTML = "";

  topicsList.forEach(t => {
    const btn = document.createElement("button");
    btn.className = "topic-btn";
    btn.textContent = t;

    if (selectedTopic === t) {
      btn.style.background = topicColors[t] || "#6366f1";
      btn.style.color = "#0b0f1a";
      btn.style.fontWeight = "bold";
    } else {
      btn.style.background = "rgba(255,255,255,0.06)";
      btn.style.color = "#94a3b8";
      btn.style.fontWeight = "normal";
    }

    btn.onclick = () => {
      selectedTopic = t;
      currentPage = 0;
      updateUI();
    };

    container.appendChild(btn);
  });
}

function renderProgress() {
  const progressSection = document.getElementById("progress-section");
  if (submitted) {
    progressSection.style.display = "none";
    return;
  }
  progressSection.style.display = "block";

  const filtered = getFilteredQuestions();
  const answeredCount = filtered.filter(q => answers[q.id]).length;

  document.getElementById("answered-count").textContent = `${answeredCount} / ${filtered.length} answered`;
  document.getElementById("page-count").textContent = `Page ${currentPage + 1} of ${getTotalPages()}`;
  document.getElementById("progress-bar-fill").style.width = `${(answeredCount / filtered.length) * 100}%`;
}

function renderQuestions() {
  const container = document.getElementById("questions-container");
  container.innerHTML = "";

  const pageQ = getPageQuestions();

  pageQ.forEach((q, idx) => {
    const globalIdx = currentPage * PAGE_SIZE + idx;
    const selected = answers[q.id];
    const trueAnsLetter = q.answer.charAt(0);
    const isCorrect = submitted && selected === trueAnsLetter;
    const isWrong = submitted && selected && selected !== trueAnsLetter;
    const topicColor = topicColors[q.topic] || "#6366f1";

    const card = document.createElement("div");
    card.className = "question-card";

    if (submitted) {
      card.style.borderColor = isCorrect ? "#4ade80" : isWrong ? "#f87171" : "#374151";
    }

    let optionsHTML = q.options.map(opt => {
      const letter = opt.charAt(0);
      const isSelected = selected === letter;
      const isRight = submitted && letter === trueAnsLetter;
      const isUserWrong = submitted && isSelected && letter !== trueAnsLetter;

      let bg = "rgba(255,255,255,0.03)";
      let border = "1px solid #1e293b";
      let textColor = "#94a3b8";
      let icon = "";

      if (isRight) {
        bg = "rgba(74,222,128,0.12)"; border = "1px solid #4ade80"; textColor = "#4ade80"; icon = "✓";
      } else if (isUserWrong) {
        bg = "rgba(248,113,113,0.12)"; border = "1px solid #f87171"; textColor = "#f87171"; icon = "✗";
      } else if (!submitted && isSelected) {
        bg = "rgba(99,102,241,0.15)"; border = "1px solid #6366f1"; textColor = "#a5b4fc";
      }

      return `
        <button class="option-btn" 
          onclick="handleSelect(${q.id}, '${letter}')"
          ${submitted ? 'disabled' : ''}
          style="background: ${bg}; border: ${border}; color: ${textColor};">
          <span class="option-letter" style="border-color: ${textColor}">${letter}</span>
          <span>${opt.substring(3)}</span>
          <span class="option-icon">${icon}</span>
        </button>
      `;
    }).join("");

    let unansweredFeedback = "";
    if (submitted && !selected) {
      unansweredFeedback = `<div class="unanswered-text">Not answered — correct answer: ${trueAnsLetter}</div>`;
    }

    card.innerHTML = `
      <div class="question-header">
        <div class="question-meta">
          <span class="question-topic" style="background: ${topicColor}">${q.topic}</span>
          <span class="question-num">Q${globalIdx + 1}</span>
        </div>
        <p class="question-text">${q.question}</p>
      </div>
      <div class="options-container">
        ${optionsHTML}
        ${unansweredFeedback}
      </div>
    `;

    container.appendChild(card);
  });
}

function renderPagination() {
  const container = document.getElementById("pagination-container");
  container.innerHTML = "";

  const total = getTotalPages();
  if (total <= 1) return;

  const prevBtn = document.createElement("button");
  prevBtn.className = "page-btn nav-btn";
  prevBtn.textContent = "← Prev";
  prevBtn.disabled = currentPage === 0;
  prevBtn.onclick = () => { currentPage = Math.max(0, currentPage - 1); updateUI(); };
  container.appendChild(prevBtn);

  // Generate pagination buttons intelligently for many pages
  const createPageBtn = (i) => {
    const numBtn = document.createElement("button");
    numBtn.className = `page-btn num-btn ${currentPage === i ? 'active' : ''}`;
    numBtn.textContent = i + 1;
    numBtn.onclick = () => { currentPage = i; updateUI(); };
    return numBtn;
  };

  // Keep it simple: showing up to 7 buttons max so it doesn't break UI with 25 pages
  let startPage = Math.max(0, currentPage - 3);
  let endPage = Math.min(total - 1, currentPage + 3);

  if (startPage === 0) endPage = Math.min(total - 1, 6);
  if (endPage === total - 1) startPage = Math.max(0, total - 7);

  if (startPage > 0) {
    container.appendChild(createPageBtn(0));
    if (startPage > 1) {
      const dots = document.createElement("span");
      dots.style.color = "#64748b";
      dots.style.padding = "8px";
      dots.textContent = "...";
      container.appendChild(dots);
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    container.appendChild(createPageBtn(i));
  }

  if (endPage < total - 1) {
    if (endPage < total - 2) {
      const dots = document.createElement("span");
      dots.style.color = "#64748b";
      dots.style.padding = "8px";
      dots.textContent = "...";
      container.appendChild(dots);
    }
    container.appendChild(createPageBtn(total - 1));
  }

  const nextBtn = document.createElement("button");
  nextBtn.className = "page-btn nav-btn";
  nextBtn.textContent = "Next →";
  nextBtn.disabled = currentPage === total - 1;
  nextBtn.onclick = () => { currentPage = Math.min(total - 1, currentPage + 1); updateUI(); };
  container.appendChild(nextBtn);
}

function renderActions() {
  const container = document.getElementById("actions-container");
  container.innerHTML = "";

  const filtered = getFilteredQuestions();
  const answeredCount = filtered.filter(q => answers[q.id]).length;

  const btn = document.createElement("button");
  btn.className = submitted ? "action-btn retake-btn" : "action-btn submit-btn";

  if (!submitted) {
    btn.textContent = `Submit Quiz (${answeredCount}/${filtered.length})`;
    btn.onclick = handleSubmit;
  } else {
    btn.textContent = "↺ Retake Quiz";
    btn.onclick = handleReset;
  }

  container.appendChild(btn);
}

// Handlers
window.handleSelect = function (qId, optLetter) {
  if (submitted) return;
  answers[qId] = optLetter;
  updateUI();
};

function handleSubmit() {
  const filtered = getFilteredQuestions();
  const unanswered = filtered.filter(q => !answers[q.id]);
  if (unanswered.length > 0) {
    alert(`Please answer all questions. You have ${unanswered.length} unanswered.`);
    return;
  }
  submitted = true;
  currentPage = 0;
  updateUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleReset() {
  answers = {};
  submitted = false;
  currentPage = 0;
  updateUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Global Update
function updateUI() {
  renderScoreCard();
  renderFilters();
  renderProgress();
  renderQuestions();
  renderPagination();
  renderActions();
}

// Init
updateUI();