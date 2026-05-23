import React, { useState } from 'react';
import { ChevronDown, Lightbulb, Image as ImageIcon, ShieldAlert, FileText, CheckCircle2 } from 'lucide-react';

// --- Reusable UI Components for Mobile ---

const Accordion = ({ title, frequency, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Color code frequency badges
  let badgeColor = "bg-emerald-100 text-emerald-700"; // Default (1)
  if (frequency >= 4) badgeColor = "bg-rose-100 text-rose-700";
  else if (frequency >= 2) badgeColor = "bg-amber-100 text-amber-700";

  return (
    <div className="mb-2.5 bg-white rounded-xl shadow-[0_2px_8px_-3px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-3.5 flex justify-between items-start gap-3 focus:outline-none active:bg-slate-50 transition-colors"
      >
        <div className="flex-1">
          <h3 className="font-semibold text-slate-800 text-[15px] leading-snug">{title}</h3>
          {frequency && (
            <span className={`inline-flex items-center mt-2 text-[10px] font-bold uppercase tracking-wider py-0.5 px-2 rounded-md ${badgeColor}`}>
              Appeared {frequency} {frequency === 1 ? 'time' : 'times'}
            </span>
          )}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-indigo-400 shrink-0 transition-transform duration-300 mt-0.5 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="p-3.5 pt-0 text-[14px] text-slate-600 space-y-3.5 border-t border-slate-50 mt-1">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// Highlighting wrapper
const H = ({ children }) => <span className="font-semibold text-slate-900 bg-yellow-200/50 px-1 rounded">{children}</span>;

// Bold highlight wrapper
const B = ({ children }) => <strong className="font-bold text-slate-800">{children}</strong>;

const MemoryTip = ({ children }) => (
  <div className="flex gap-2.5 items-start bg-amber-50 border-l-4 border-amber-400 p-2.5 rounded-r-lg mt-3">
    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
    <div className="text-amber-900 text-[13px] leading-relaxed font-medium">{children}</div>
  </div>
);

const DiagramRef = ({ children }) => (
  <div className="flex gap-2.5 items-start bg-sky-50 border-l-4 border-sky-400 p-2.5 rounded-r-lg mt-3">
    <ImageIcon className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
    <div className="text-sky-800 text-[13px] leading-relaxed">{children}</div>
  </div>
);

const TableContainer = ({ children }) => (
  <div className="overflow-x-auto my-3 rounded-lg border border-slate-200 shadow-sm">
    <table className="min-w-full text-left border-collapse text-[13px]">
      {children}
    </table>
  </div>
);

const Th = ({ children }) => <th className="bg-slate-100 p-2 border-b border-slate-200 font-semibold text-slate-700 whitespace-nowrap">{children}</th>;
const Td = ({ children }) => <td className="p-2 border-b border-slate-100 text-slate-600">{children}</td>;


// --- Main Application ---

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans sm:max-w-md sm:mx-auto sm:border-x sm:border-slate-200 sm:shadow-xl relative pb-10">
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-indigo-600 shadow-md">
        <div className="p-4 flex items-center justify-between text-white">
          <div>
            <h1 className="text-lg font-bold leading-tight">CCNS Study Guide</h1>
            <p className="text-indigo-200 text-[11px] font-medium tracking-wide">UNIT 3 & UNIT 4 • STALLINGS 8TH ED.</p>
          </div>
          <FileText className="w-6 h-6 text-indigo-200" />
        </div>
      </div>

      <div className="p-3">

        {/* ======================= UNIT 3 ======================= */}
        <div className="mt-2 mb-6">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-4 shadow-sm mb-4 text-white">
            <h2 className="text-sm font-bold opacity-80 uppercase tracking-wider mb-1">Unit 3</h2>
            <h3 className="text-lg font-bold leading-snug">Message Authentication & Hash Functions</h3>
          </div>

          {/* TOPIC 1 */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-indigo-800 mb-3 uppercase tracking-wide border-b-2 border-indigo-100 pb-1 inline-block">
              Topic 1: Message Auth Requirements & Functions
            </h4>
            
            <Accordion title="Q1: What is a Message Authentication Code (MAC)? Explain its basic uses. How is MAC different from encryption?" frequency={5}>
              <p>
                A MAC is a small fixed-size block of data (cryptographic checksum) generated as a function of the message and a secret key:<br/>
                <code className="bg-slate-100 text-pink-600 px-1.5 py-0.5 rounded font-mono text-xs block mt-1 w-fit">MAC = C(K, M)</code> 
                where M = message, K = shared secret key.
              </p>
              
              <p><B>How it works:</B> Sender computes MAC and appends it to the message. Receiver recomputes MAC using the same key; if it matches, the message is authentic.</p>

              <div>
                <B>Guarantees provided by MAC:</B>
                <ol className="list-decimal pl-4 space-y-1 mt-1">
                  <li>Message has <H>not been altered</H> — an attacker cannot change the message without invalidating the MAC (key unknown).</li>
                  <li>Message is <H>from the alleged sender</H> — only the key-holder could produce a valid MAC.</li>
                  <li><H>Proper sequence</H> — if sequence numbers are used, they cannot be forged.</li>
                </ol>
              </div>

              <div>
                <B>Three Basic Uses (why MAC over encryption):</B>
                <ol className="list-decimal pl-4 space-y-1 mt-1">
                  <li><B>Broadcast authentication</B> — one message sent to many destinations; only one destination verifies authenticity. Cheaper and more reliable.</li>
                  <li><B>Selective checking</B> — a heavily loaded server authenticates only selected messages at random (not all need decryption).</li>
                  <li><B>Program authentication</B> — a computer program runs in plaintext and the MAC is checked periodically to verify integrity; avoids decrypting every execution.</li>
                  <li><B>Confidentiality not needed</B> — e.g., SNMPv3 separates authentication and confidentiality. Authentication needed; secrecy optional.</li>
                  <li><B>Architectural flexibility</B> — authentication at application layer; confidentiality at transport layer.</li>
                  <li><B>Extended protection period</B> — MAC protects the message even after reception; encryption protection is lost once decrypted.</li>
                </ol>
              </div>

              <B>MAC vs Encryption:</B>
              <TableContainer>
                <thead>
                  <tr><Th>Feature</Th><Th>MAC</Th><Th>Encryption</Th></tr>
                </thead>
                <tbody>
                  <tr><Td>Reversibility</Td><Td><H>Not reversible</H> (many-to-one)</Td><Td>Must be reversible (decryption)</Td></tr>
                  <tr><Td>Primary purpose</Td><Td>Authentication/integrity</Td><Td>Confidentiality</Td></tr>
                  <tr><Td>Key sharing</Td><Td>Shared secret key</Td><Td>Shared or public/private</Td></tr>
                  <tr><Td>Output</Td><Td>Fixed-size tag</Td><Td>Ciphertext of msg length</Td></tr>
                  <tr><Td>Digital signature</Td><Td>Cannot provide</Td><Td>Can support via private key</Td></tr>
                </tbody>
              </TableContainer>

              <DiagramRef><B>Figure 12.4 (p. 386)</B> — "Basic Uses of Message Authentication Code (MAC)"</DiagramRef>
              <MemoryTip>MAC = "<B>M</B>essage <B>A</B>uthenticated with a <B>C</B>hecksum." Think of it as a tamper-proof seal — anyone with the key can verify it, but the message itself remains readable.</MemoryTip>
            </Accordion>

            <Accordion title="Q2: Use Internal and External Error Control with Symmetric Encryption to explain how Message Authentication can be achieved." frequency={2}>
              <p>Two approaches combine an error-detecting code (like FCS/CRC) with symmetric encryption:</p>
              
              <div>
                <B>Internal Error Control (Figure 12.2a):</B>
                <ul className="list-disc pl-4 space-y-1 mt-1">
                  <li>The FCS/error control is computed first and appended to the message M.</li>
                  <li>The combined block <code>[M || FCS]</code> is then <H>encrypted</H>.</li>
                  <li>At the receiver, the block is decrypted and the FCS is verified.</li>
                  <li><B>Authentication is achieved because:</B> only the key-holder could produce a valid encryption, and any alteration would corrupt the FCS on decryption.</li>
                </ul>
              </div>

              <div>
                <B>External Error Control (Figure 12.2b):</B>
                <ul className="list-disc pl-4 space-y-1 mt-1">
                  <li>The message M is <H>first encrypted</H>, producing ciphertext C.</li>
                  <li>The FCS is then computed on C and appended: <code>[C || FCS]</code>.</li>
                  <li>At the receiver, FCS is verified first; if valid, the ciphertext is decrypted.</li>
                  <li><B>A problem:</B> An attacker can alter C (without knowing the key) and recompute the FCS, making the outer check pass while the message inside is corrupted.</li>
                </ul>
              </div>

              <p><B>Conclusion:</B> Internal error control (encrypt-then-authenticate over plaintext) is preferred because the authentication is tied to the actual plaintext content.</p>
              
              <DiagramRef><B>Figure 12.2, p. 383</B> — "Internal and External Error Control"</DiagramRef>
              <MemoryTip><B>"Inside is safer"</B> — FCS inside encryption protects authenticity of plaintext. FCS outside only checks the ciphertext shell.</MemoryTip>
            </Accordion>

            <Accordion title="Q3: Why are separate MAC functions used when message encryption can provide authentication?" frequency={1}>
              <p>Symmetric encryption does provide authentication in theory, but separate MACs are preferred because:</p>
              <ol className="list-decimal pl-4 space-y-1 mt-1">
                <li><B>Broadcast scenario</B> — One message to many destinations: only one receiver should check authenticity. Encrypting for multiple parties is complex and expensive. A single MAC allows one designated verifier.</li>
                <li><B>Selective authentication</B> — A server under heavy load can authenticate only selected incoming messages using MACs, without full decryption overhead.</li>
                <li><B>Program integrity</B> — A program in plaintext with an attached MAC can execute without decryption. The MAC is checked only when integrity verification is required.</li>
                <li><B>Confidentiality not needed</B> — Some applications require authentication without secrecy; MAC serves this without encryption overhead.</li>
                <li><B>Architectural flexibility</B> — Authentication and confidentiality can be implemented at different layers.</li>
                <li><B>Extended protection</B> — Encryption-based authentication is lost once decrypted; a stored MAC can still be checked later.</li>
              </ol>
              <MemoryTip>Think "<B>BSPAL</B>" — <B>B</B>roadcast, <B>S</B>elective, <B>P</B>rogram, <B>A</B>rchitecture, <B>L</B>ong-term protection.</MemoryTip>
            </Accordion>

            <Accordion title="Q4: Describe any one Authentication Function with a diagram." frequency={1}>
              <p><B>Authentication using Hash Function (Keyed Hash / HMAC):</B></p>
              <p>A hash function H maps a message M of any length to a fixed-length hash value <code>h = H(M)</code>. For message authentication, a shared secret key is combined with the message:</p>
              
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li>Sender computes: <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded text-xs">MAC = H(K || M)</code> (key prepended to message, then hashed)</li>
                <li>Sends <code>[M, MAC]</code></li>
                <li>Receiver recomputes MAC using the same key and verifies</li>
              </ul>

              <p><B>Properties required:</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li>Easy to compute <code>H(M)</code> given M</li>
                <li>Computationally infeasible to find M from h (one-way)</li>
                <li>Computationally infeasible to find two messages with the same hash (collision-resistant)</li>
              </ul>
              
              <DiagramRef><B>Figure 11.3 (p. 341)</B> & <B>Figure 12.4 (p. 386)</B> — "Simplified Examples of Hash Function for Message Authentication"</DiagramRef>
              <MemoryTip>Hash for authentication = "<B>Digital fingerprint</B> of the message — unique, compact, unforgeable."</MemoryTip>
            </Accordion>
          </div>

          {/* TOPIC 2 */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-indigo-800 mb-3 uppercase tracking-wide border-b-2 border-indigo-100 pb-1 inline-block">
              Topic 2: Hash Algorithms — MD5 and SHA
            </h4>

            <Accordion title="Q5: With a neat diagram, explain the Hash Function. Compare MD5 and SHA-1." frequency={4}>
              <p><B>Hash Function Overview:</B></p>
              <p>A cryptographic hash function takes a variable-length message M as input and produces a fixed-length output (hash value / message digest): <code>h = H(M)</code></p>
              
              <p><B>Properties of a Secure Hash Function:</B></p>
              <ol className="list-decimal pl-4 space-y-1 mt-1">
                <li><B>Variable input, fixed output</B> — accepts any message size, produces fixed n-bit output.</li>
                <li><B>Efficiency</B> — H(x) must be easy to compute.</li>
                <li><B>One-way (Preimage resistance)</B> — computationally infeasible to find x given H(x).</li>
                <li><B>Weak collision resistance</B> — given x, infeasible to find y ≠ x such that H(x) = H(y).</li>
                <li><B>Strong collision resistance</B> — infeasible to find any pair (x, y) with x ≠ y such that H(x) = H(y).</li>
                <li><B>Pseudorandomness</B> — output passes statistical tests for randomness.</li>
              </ol>

              <p><B>General Structure (Iterated Hash):</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li>Message M is padded and divided into fixed-size blocks Y₀, Y₁, ..., Y(L-1)</li>
                <li>An iterative compression function f processes each block with a chaining variable CV.</li>
              </ul>

              <DiagramRef><B>Figure 11.8 (p. 351)</B> & <B>Figure 11.9 (p. 354)</B> — "General Structure of Secure Hash Code" & "Message Digest Generation Using SHA-512"</DiagramRef>

              <B>Comparison: MD5 vs SHA-1</B>
              <TableContainer>
                <thead>
                  <tr><Th>Parameter</Th><Th>MD5</Th><Th>SHA-1</Th></tr>
                </thead>
                <tbody>
                  <tr><Td>Designed by</Td><Td>Ron Rivest (1991)</Td><Td>NIST/NSA (1995)</Td></tr>
                  <tr><Td>Hash length</Td><Td><H>128 bits</H></Td><Td><H>160 bits</H></Td></tr>
                  <tr><Td>Block size</Td><Td>512 bits</Td><Td>512 bits</Td></tr>
                  <tr><Td>Word size</Td><Td>32 bits</Td><Td>32 bits</Td></tr>
                  <tr><Td>Rounds</Td><Td>4 (16 steps ea = 64)</Td><Td>4 (20 steps ea = 80)</Td></tr>
                  <tr><Td>Security (brute)</Td><Td>~2⁶⁴ operations</Td><Td>~2⁸⁰ operations</Td></tr>
                  <tr><Td>Status</Td><Td><H>Crypto broken</H></Td><Td><H>Deprecated</H></Td></tr>
                </tbody>
              </TableContainer>

              <p><B>SHA-512 Steps:</B></p>
              <ol className="list-decimal pl-4 space-y-1 mt-1">
                <li><B>Append padding bits</B> — pad to 896 mod 1024 bits.</li>
                <li><B>Append length</B> — 128-bit block containing original msg length.</li>
                <li><B>Initialize hash buffer</B> — eight 64-bit registers (a-h).</li>
                <li><B>Process message</B> — 1024-bit block goes through 80 rounds.</li>
                <li><B>Output</B> — final 512-bit hash value.</li>
              </ol>

              <MemoryTip>
                MD5 = <B>128 bits = 16 bytes</B> — "MD5 is sweet 16."<br/>
                SHA-1 = <B>160 bits</B> — "SHA-1 is bigger and stronger."<br/>
                Both are now <B>broken</B>.
              </MemoryTip>
            </Accordion>
          </div>

          {/* TOPIC 3 */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-indigo-800 mb-3 uppercase tracking-wide border-b-2 border-indigo-100 pb-1 inline-block">
              Topic 3: Digital Signatures & DSS
            </h4>

            <Accordion title="Q6: Define properties of Digital Signatures. Explain DSS signing function with a diagram." frequency={4}>
              <p><B>Properties of Digital Signatures:</B></p>
              <ol className="list-decimal pl-4 space-y-1 mt-1">
                <li>Must <H>verify the author and date/time</H> of the signature.</li>
                <li>Must <H>authenticate the contents</H> at the time of signing.</li>
                <li>Must be <H>verifiable by third parties</H> to resolve disputes.</li>
                <li>Must <H>depend on the message</H> being signed.</li>
                <li>Must use information <H>known only to the sender</H> (prevents forgery).</li>
                <li>Must be easy to produce and verify.</li>
                <li>Must be computationally infeasible to forge.</li>
                <li>Practical to retain a copy in storage.</li>
              </ol>

              <p><B>Digital Signature Standard (DSS) — DSA Approach:</B></p>
              <p>DSA uses SHA for hashing and discrete logarithm problem for security. It provides <B>only digital signature</B> (no encryption).</p>

              <p><B>Global Components:</B> <code>p</code> (Prime), <code>q</code> (Prime divisor), <code>g</code>.</p>
              <p><B>User Keys:</B> Private key <code>x</code>, Public key <code>y = g^x mod p</code>.</p>

              <p><B>Signing Process:</B></p>
              <ol className="list-decimal pl-4 space-y-1 mt-1">
                <li>Choose random <code>k</code></li>
                <li>Compute <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded text-xs">r = (g^k mod p) mod q</code></li>
                <li>Compute <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded text-xs">s = [k⁻¹ (H(M) + xr)] mod q</code></li>
                <li>Signature = <B>(r, s)</B></li>
              </ol>

              <p><B>Verification Process:</B></p>
              <ol className="list-decimal pl-4 space-y-1 mt-1">
                <li>Compute <code>w = (s')⁻¹ mod q</code></li>
                <li>Compute <code>u₁</code> and <code>u₂</code></li>
                <li>Compute <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded text-xs">v = [(g^u1 · y^u2) mod p] mod q</code></li>
                <li>Signature is valid if <B>v = r'</B></li>
              </ol>

              <DiagramRef><B>Figure 13.2, 13.3, 13.4 (p. 424-426)</B> — "DSA Signing and Verifying"</DiagramRef>
              
              <MemoryTip>
                DSA = <B>Sign with r and s</B> — "<B>r</B>andom k gives <B>r</B>, <B>s</B>ecret key gives <B>s</B>."<br/>
                Verify: compute <B>v</B>, check if <B>v = r</B>.<br/>
                DSA: only <B>signature</B> — "<B>D</B>on't <B>S</B>tore <B>A</B>nything (confidential) with DSA."
              </MemoryTip>
            </Accordion>
          </div>

          {/* TOPIC 4 */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-indigo-800 mb-3 uppercase tracking-wide border-b-2 border-indigo-100 pb-1 inline-block">
              Topic 4: Kerberos Authentication Service
            </h4>

            <Accordion title="Q7: Explain working of Kerberos Version 4 with a diagram. Explain the importance of Kerberos." frequency={5}>
              <p><B>What is Kerberos?</B></p>
              <p>A centralized, symmetric-key-based authentication service for distributed client/server environments. Uses a trusted third-party server.</p>

              <p><B>Requirements/Goals:</B> Secure, Reliable, Transparent, Scalable.</p>

              <p><B>Three Threats Addressed:</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li>User pretending to be another user.</li>
                <li>Altering network addresses to impersonate.</li>
                <li>Replay attacks from eavesdropped messages.</li>
              </ul>

              <p><B>Kerberos Version 4 Protocol — Three-Phase Exchange:</B></p>
              
              <div className="space-y-2 mt-2">
                <p><B>Phase (a): Authentication Service (AS) — Get TGT</B><br/>
                (1) C → AS: Request<br/>
                (2) AS → C: <H>Ticket-Granting Ticket (TGT)</H> + Session Key</p>

                <p><B>Phase (b): Ticket-Granting Service (TGS) — Get Service Ticket</B><br/>
                (3) C → TGS: TGT + Authenticator<br/>
                (4) TGS → C: <H>Service Ticket</H> + Session Key</p>

                <p><B>Phase (c): Client/Server Exchange — Get Service</B><br/>
                (5) C → V (Server): Service Ticket + Authenticator<br/>
                (6) V → C: Mutual authentication reply</p>
              </div>

              <DiagramRef><B>Figure 16.3 & 16.4 (p. 517-518)</B> — "Kerberos Exchanges"</DiagramRef>
              
              <MemoryTip>
                <B>AS</B> = "Who are you?" — gives TGT<br/>
                <B>TGS</B> = "What do you want?" — gives service ticket<br/>
                <B>V (Server)</B> = "Come in!" — provides service<br/>
                Think: <B>"3 tickets, 3 servers, 3 phases"</B>
              </MemoryTip>
            </Accordion>

            <Accordion title="Q8: Differentiate between Kerberos Version 4 and Version 5." frequency={4}>
              <p><B>Environmental Shortcomings Fixed in V5:</B></p>
              <TableContainer>
                <thead>
                  <tr><Th>Feature</Th><Th>Version 4</Th><Th>Version 5</Th></tr>
                </thead>
                <tbody>
                  <tr><Td>Encryption</Td><Td>DES only</Td><Td><H>Any algorithm</H> (e.g., AES)</Td></tr>
                  <tr><Td>Network</Td><Td>IP addresses only</Td><Td>Any address type</Td></tr>
                  <tr><Td>Byte ordering</Td><Td>Non-standard</Td><Td>ASN.1 / BER (standard)</Td></tr>
                  <tr><Td>Ticket lifetime</Td><Td>Max ~21 hours</Td><Td><H>Arbitrary lifetimes</H></Td></tr>
                  <tr><Td>Forwarding</Td><Td>Not supported</Td><Td>Supported (delegated)</Td></tr>
                </tbody>
              </TableContainer>

              <p><B>Technical Deficiencies Fixed in V5:</B></p>
              <TableContainer>
                <thead>
                  <tr><Th>Issue</Th><Th>Version 4</Th><Th>Version 5</Th></tr>
                </thead>
                <tbody>
                  <tr><Td>Double encryption</Td><Td>Tickets encrypted twice</Td><Td>Encrypted only once</Td></tr>
                  <tr><Td>Session key reuse</Td><Td>Replay risk</Td><Td>Negotiate <B>subsession key</B></Td></tr>
                  <tr><Td>Password attacks</Td><Td>Vulnerable</Td><Td><H>Preauthentication</H> added</Td></tr>
                </tbody>
              </TableContainer>

              <MemoryTip>V5 improvements = "<B>ENAMPT</B>":<br/>
              <B>E</B>ncryption flexibility, <B>N</B>etwork address flexibility, <B>A</B>rbitrary lifetime, <B>M</B>essage standard, <B>P</B>reauthentication, <B>T</B>ransferable credentials.</MemoryTip>
            </Accordion>
          </div>

          {/* TOPIC 5 */}
          <div className="mb-8">
            <h4 className="text-sm font-bold text-indigo-800 mb-3 uppercase tracking-wide border-b-2 border-indigo-100 pb-1 inline-block">
              Topic 5: X.509 Authentication Service
            </h4>

            <Accordion title="Q9: Explain the general format of X.509 Public-Key Certificate." frequency={5}>
              <p>X.509 is an ITU-T standard that defines a framework for public-key certificates. Used in SSL/TLS, S/MIME, IPSec, etc.</p>

              <p><B>Certificate Format Fields:</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1 text-[13px]">
                <li><B>Version:</B> 1 (default), 2, or 3 (extensions)</li>
                <li><B>Serial Number:</B> Unique integer within the CA</li>
                <li><B>Signature Algo Identifier:</B> Algorithm used to sign</li>
                <li><B>Issuer Name:</B> X.500 name of CA that created it</li>
                <li><B>Period of Validity:</B> "Not Before" and "Not After"</li>
                <li><B>Subject Name:</B> X.500 name of cert owner</li>
                <li><B>Subject's Public Key Info:</B> Public key + algorithm</li>
                <li><B>Extensions:</B> Optional (v3 only)</li>
                <li><B>Signature:</B> <H>CA's digital signature over all fields</H></li>
              </ul>

              <p className="mt-2"><B>How it is used:</B><br/>
              User A presents cert to User B. B extracts CA's public key → verifies CA's signature → trusts A's public key.</p>

              <DiagramRef><B>Figure 15.11(a) (p. 487)</B> — "X.509 Certificate Format"</DiagramRef>

              <MemoryTip>Fields = "<B>VeSS-PISS-E-Sig</B>"<br/>
              <B>Ve</B>rsion, <B>S</B>erial, <B>S</B>ig algo, <B>I</B>ssuer, <B>P</B>eriod, <B>S</B>ubject name, <B>S</B>ubject key, <B>E</B>xtensions, <B>Sig</B>nature.</MemoryTip>
            </Accordion>

            <Accordion title="Q10: List and Explain X.509 Authentication Procedures." frequency={3}>
              <p>X.509 defines three authentication procedures:</p>

              <ol className="list-decimal pl-4 space-y-3 mt-2">
                <li>
                  <B>One-Way Authentication (1 Message):</B><br/>
                  A sends a single message to B establishing A's identity and message freshness (timestamp tA). Used when only B needs to verify A.
                </li>
                <li>
                  <B>Two-Way Authentication (2 Messages):</B><br/>
                  A sends to B. B replies to A with timestamp tB and A's nonce. Establishes <H>mutual authentication</H>.
                </li>
                <li>
                  <B>Three-Way Authentication (3 Messages):</B><br/>
                  A → B, B → A, and then A replies to B sending back B's nonce. Avoids the need for synchronized clocks (uses nonces instead of timestamps).
                </li>
              </ol>

              <MemoryTip>
                1-way = <B>"A talks to B"</B> (one direction)<br/>
                2-way = <B>"A and B talk"</B> (mutual, needs clock sync)<br/>
                3-way = <B>"A, B, A again"</B> (NO clock sync needed)
              </MemoryTip>
            </Accordion>

            <Accordion title="Q11: Explain X.509 Certificate Chaining. What are Forward and Reverse Certificates?" frequency={3}>
              <p><B>Certificate Chaining:</B><br/>
              When users A and B are certified by different CAs (X1 and X2), they use a chain of certificates through intermediate CAs.</p>
              
              <p className="mt-1">
                Chain for A to get B's key: <B>X1&lt;&lt;X2&gt;&gt; X2&lt;&lt;B&gt;&gt;</B><br/>
                A knows X1's key → verifies X2's cert (signed by X1) → gets X2's key → verifies B's cert (signed by X2) → gets B's key.
              </p>

              <p className="mt-2"><B>Forward and Reverse Certificates:</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li><B>Forward Certificates:</B> Certs of CA X generated and signed by <H>other CAs</H> (certifying X from outside).</li>
                <li><B>Reverse Certificates:</B> Certs generated <H>by X</H> that are certs of other CAs (certifying others from X's perspective).</li>
              </ul>

              <MemoryTip>
                <B>Forward</B> = "Someone else vouches for me"<br/>
                <B>Reverse</B> = "I vouch for someone else"
              </MemoryTip>
            </Accordion>

            <Accordion title="Q12: Discuss the necessity of Revocation of Digital Certificates." frequency={2}>
              <p>Certificates have a Validity Period, but early revocation is necessary for three reasons:</p>
              <ol className="list-decimal pl-4 space-y-1 mt-1">
                <li><H>Private key is compromised</H> (stolen/leaked).</li>
                <li><H>User no longer certified</H> by the CA (name change, policy breach).</li>
                <li><H>CA's certificate is compromised</H> (all issued certs become invalid).</li>
              </ol>

              <p className="mt-2"><B>Certificate Revocation List (CRL):</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li>Maintained and signed by the CA.</li>
                <li>Contains all revoked-but-not-expired certificates.</li>
                <li>Entries identified by <B>serial number</B> + <B>revocation date</B>.</li>
              </ul>

              <MemoryTip>Three R's of revocation — "<B>K</B>ey <B>C</B>ompromised, <B>C</B>A drops you, <B>C</B>A compromised" = <B>KC3</B>.</MemoryTip>
            </Accordion>
          </div>
        </div>

        {/* ======================= UNIT 4 ======================= */}
        <div className="mt-6 mb-6">
          <div className="bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl p-4 shadow-sm mb-4 text-white">
            <h2 className="text-sm font-bold opacity-80 uppercase tracking-wider mb-1">Unit 4</h2>
            <h3 className="text-lg font-bold leading-snug">Malicious Software, PGP & Firewall</h3>
          </div>

          {/* TOPIC 6 */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-teal-800 mb-3 uppercase tracking-wide border-b-2 border-teal-100 pb-1 inline-block">
              Topic 6: Viruses and Related Threats
            </h4>

            <Accordion title="Q13: What is a Virus? List and explain types of viruses. Explain the phases of virus lifecycle." frequency={5}>
              <p><B>Definition:</B><br/>
              A computer program that can <H>copy itself and infect</H> without permission. It attaches itself to a <B>host program</B> and replicates when executed.</p>

              <p className="mt-2"><B>Four Phases of Virus Lifecycle:</B></p>
              <ol className="list-decimal pl-4 space-y-1 mt-1">
                <li><B>Dormant phase</B> — Idle, waiting to be activated.</li>
                <li><B>Propagation phase</B> — Replicates into other programs/disk areas.</li>
                <li><B>Triggering phase</B> — Activated by an event (date, user action).</li>
                <li><B>Execution phase</B> — Payload executes (harmless or destructive).</li>
              </ol>

              <p className="mt-2"><B>Types of Viruses:</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1 text-[13px]">
                <li><B>Boot sector:</B> Infects master boot record.</li>
                <li><B>File/Program:</B> Attaches to executables (.exe).</li>
                <li><B>Macro:</B> Infects documents (Word, Excel).</li>
                <li><B>Multipartite:</B> Infects both boot sector and files.</li>
                <li><B>Stealth:</B> Disguises modifications to avoid detection.</li>
                <li><B>Polymorphic:</B> Mutates with each infection to evade signature detection.</li>
                <li><B>Metamorphic:</B> Completely rewrites itself.</li>
              </ul>

              <MemoryTip>
                <B>4 phases</B> = "<B>D</B>ogs <B>P</B>lay <B>T</B>hen <B>E</B>at" (Dormant, Propagation, Triggering, Execution).
              </MemoryTip>
            </Accordion>

            <Accordion title="Q14: Explain Trapdoor, Logic Bomb, and Trojan Horse." frequency={2}>
              <ul className="space-y-3">
                <li>
                  <B>Trapdoor (Backdoor):</B> Undocumented entry point built by developers. Bypasses normal authentication. Risk if left in production.
                </li>
                <li>
                  <B>Logic Bomb:</B> Malicious code embedded in a legitimate program. Remains dormant until a <H>trigger condition</H> is met (e.g., a specific date), then executes destructive payload.
                </li>
                <li>
                  <B>Trojan Horse:</B> Program that appears to have a legitimate function but contains a <H>hidden malicious function</H>. Does not replicate. Exploits user authorization.
                </li>
              </ul>

              <MemoryTip>
                <B>Trapdoor</B> = Hidden door (developer left it).<br/>
                <B>Logic Bomb</B> = Hidden bomb (explodes on trigger).<br/>
                <B>Trojan</B> = Hidden enemy (looks friendly, hides damage).
              </MemoryTip>
            </Accordion>
          </div>

          {/* TOPIC 7 */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-teal-800 mb-3 uppercase tracking-wide border-b-2 border-teal-100 pb-1 inline-block">
              Topic 7: Email Security — PGP
            </h4>

            <Accordion title="Q15: Explain PGP Services in detail." frequency={3}>
              <p><B>PGP (Pretty Good Privacy)</B> is an email security protocol providing authentication and confidentiality.</p>
              
              <ol className="list-decimal pl-4 space-y-2 mt-2">
                <li><B>Authentication (Digital Signature):</B> Hash created with SHA-1, signed with sender's <B>private key</B>.</li>
                <li><B>Confidentiality (Message Encryption):</B> Encrypted with a one-time <B>session key</B> (symmetric), which is then encrypted with receiver's <B>public key</B>.</li>
                <li><B>Compression:</B> Message is compressed using ZIP <H>after signing but before encryption</H>.</li>
                <li><B>Email Compatibility (Radix-64):</B> Converts binary data to Base64 ASCII format for email transmission (adds 33% overhead).</li>
                <li><B>Segmentation and Reassembly:</B> Automatically segments large messages into chunks.</li>
              </ol>

              <MemoryTip>
                PGP services = "<B>ACCES</B>" → <B>A</B>uth, <B>C</B>onfidentiality, <B>C</B>ompression, <B>E</B>mail compatibility, <B>S</B>egmentation.
              </MemoryTip>
            </Accordion>

            <Accordion title="Q16: Explain different Key Rings used in PGP. Explain the Web of Trust." frequency={3}>
              <p><B>1. Private Key Ring:</B><br/>
              Stores the user's own <H>private/public key pairs</H>. Protected by a hash of the user's passphrase.</p>

              <p><B>2. Public Key Ring:</B><br/>
              Stores <H>public keys of other users</H> (correspondents). Includes Owner Trust, Signatures from others, and Key Legitimacy fields.</p>

              <p className="mt-2"><B>Web of Trust:</B><br/>
              PGP uses a decentralized trust model instead of a CA. Users assign trust levels to keys (Unknown, Untrusted, Marginally Trusted, Fully Trusted). A key is legitimate if signed by 1 fully trusted or 2 marginally trusted introducers.</p>

              <MemoryTip>
                Private Key Ring = <B>"My Keys"</B><br/>
                Public Key Ring = <B>"Address Book"</B><br/>
                Web of Trust = <B>"Voucher chain"</B> (transitive trust)
              </MemoryTip>
            </Accordion>
          </div>

          {/* TOPIC 8 */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-teal-800 mb-3 uppercase tracking-wide border-b-2 border-teal-100 pb-1 inline-block">
              Topic 8: Firewall Design Principles
            </h4>

            <Accordion title="Q17: What are Firewall Design Goals/Principles? Explain different types and configurations of Firewalls." frequency={5}>
              <p><B>Design Goals:</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li><H>All traffic</H> must pass through it (single choke point).</li>
                <li>Only <H>authorized traffic</H> is allowed.</li>
                <li>The firewall itself is <H>immune to penetration</H>.</li>
              </ul>

              <p className="mt-2"><B>Four Types of Firewalls:</B></p>
              <ol className="list-decimal pl-4 space-y-1 mt-1 text-[13px]">
                <li><B>Packet Filtering:</B> Applies rules to IP packets (IP, Port). Simple but vulnerable to spoofing.</li>
                <li><B>Stateful Inspection:</B> Maintains a connection state table tracking active TCP connections.</li>
                <li><B>Application-Level Gateway (Proxy):</B> Inspects full application content. Very secure but high overhead.</li>
                <li><B>Circuit-Level Gateway:</B> Sets up two TCP connections and relays segments without inspecting content.</li>
              </ol>

              <p className="mt-2"><B>Firewall Configurations:</B></p>
              <ul className="list-disc pl-4 space-y-1 mt-1 text-[13px]">
                <li><B>Single Packet-Filtering Router.</B></li>
                <li><B>Screened Host (Single-Homed):</B> Router + Bastion host.</li>
                <li><B>Screened Host (Dual-Homed):</B> Bastion host has two network interfaces.</li>
                <li><B>Screened Subnet (DMZ):</B> Two routers with a subnet between them. Public servers placed in DMZ. <H>Most secure</H>.</li>
              </ul>

              <MemoryTip>
                4 types = "<B>PS-AC</B>" (Packet, Stateful, App, Circuit).<br/>
                DMZ = "<B>D</B>ead <B>M</B>an's <B>Z</B>one" (between two worlds).<br/>
                Bastion = highly secured, hardened defender system.
              </MemoryTip>
            </Accordion>

            <Accordion title="Q18: Write a short note on Worms. Compare Viruses, Worms, and Trojans." frequency={3}>
              <p><B>Worms:</B><br/>
              A <H>self-replicating, self-propagating, self-contained</H> program that spreads via networks without human interaction. Exploits known vulnerabilities autonomously.</p>

              <TableContainer>
                <thead>
                  <tr><Th>Feature</Th><Th>Virus</Th><Th>Worm</Th><Th>Trojan</Th></tr>
                </thead>
                <tbody>
                  <tr><Td>Self-replicates</Td><Td>Yes (needs host)</Td><Td>Yes (standalone)</Td><Td>No</Td></tr>
                  <tr><Td>Spreads via</Td><Td>Infected files</Td><Td>Network/email</Td><Td>User deception</Td></tr>
                  <tr><Td>Needs user action</Td><Td>Yes</Td><Td><H>No</H></Td><Td>Yes</Td></tr>
                  <tr><Td>Hides in other code</Td><Td>Yes</Td><Td>No</Td><Td>No</Td></tr>
                </tbody>
              </TableContainer>

              <MemoryTip>
                Virus = <B>"Parasite"</B> (needs a host body).<br/>
                Worm = <B>"Snake"</B> (moves autonomously on network).<br/>
                Trojan = <B>"Actor"</B> (pretends to be good, hides evil).
              </MemoryTip>
            </Accordion>
          </div>

        </div>
        
        {/* Footer Note */}
        <div className="flex items-center justify-center gap-2 text-slate-400 text-xs mt-8 mb-4">
          <CheckCircle2 className="w-4 h-4" />
          <p>End of Study Guide</p>
        </div>

      </div>
    </div>
  );
}
