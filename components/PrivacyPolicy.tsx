import React from 'react';
import { Link } from 'react-router-dom';
import AppHeader from './AppHeader';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center p-4 pt-safe-top text-white">
      <AppHeader />
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-[30px] shadow-2xl border border-white/10 relative z-10 mb-8">
        <h1 className="text-3xl font-black mb-6 text-center text-white uppercase tracking-wider">Privacy Policy for "Say Whaaat?"</h1>
        <div className="prose prose-invert max-w-none">
          <p>
            Effective Date: 01/03/2026 | Last Updated: 17/12/2026
          </p>

          <h2 className="text-2xl font-bold mt-8">1. Introduction</h2>
          <p>
            Shmuel Klein built the "Say Whaaat?" app as a free app. This SERVICE is provided by Shmuel Klein at no cost and is intended for use as is. This page is used to inform visitors regarding our policies with the collection, use, and disclosure of Personal Information.
          </p>

          <h2 className="text-2xl font-bold mt-8">2. Information Collection and Use</h2>
          <p>
            For a better experience while using our Service, we require certain information to ensure the app functions correctly:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li><strong>Game Lobby Data:</strong> To connect players, the app requires users to enter a "Player Name" and a "Room Code." This information is processed temporarily to facilitate multiplayer connectivity and is not linked to a persistent user identity or account.</li>
            <li><strong>Local Storage:</strong> The app uses <code>localStorage</code> strictly on-device to remember your selected language preference. This preference stays on your device and is not transmitted to our servers.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8">3. Third-Party Services</h2>
          <p>
            The app uses third-party services that may collect information used to identify you or protect the Service:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li><strong>Google AdMob:</strong> We use Google AdMob to display ads. Personalized ads are served only with consent where required and only for users aged 13 and older. For users under 13, or for users who decline consent, ads are served as non-personalized and do not use behavioral tracking, in compliance with COPPA and regional privacy laws. You can learn more at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="underline text-amber-300 hover:text-amber-200">Google's Partner Sites Policy</a>.</li>
            <li><strong>Google Firebase Realtime Database:</strong> We use Firebase Realtime Database, hosted in the European Union (<code>europe-west1</code>), to manage temporary multiplayer game lobbies, sync game states, and connect players in real time.</li>
            <li><strong>Firebase App Check (reCAPTCHA Enterprise):</strong> We use Firebase App Check with reCAPTCHA Enterprise to protect the Service through app integrity verification, abuse prevention, and fraud prevention.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8">4. Log Data</h2>
          <p>
            Whenever you use our Service, in a case of an error in the app, we collect data and information (through third-party products) on your phone called Log Data. This Log Data may include information such as your device Internet Protocol ("IP") address, device name, operating system version, the configuration of the app when utilizing our Service, the time and date of your use of the Service, and other statistics.
          </p>

          <h2 className="text-2xl font-bold mt-8">5. Links to Other Sites</h2>
          <p>
            This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. Therefore, we strongly advise you to review the Privacy Policy of these websites.
          </p>

          <h2 className="text-2xl font-bold mt-8">6. Children’s Privacy (COPPA &amp; Families Policy Compliance)</h2>
          <p>
            Our Services are designed to be family-friendly and are available to users aged 9 and above. We take the privacy of children very seriously and comply with the Children’s Online Privacy Protection Act (COPPA) and the Google Play Families Policy.
          </p>

          <h3 className="text-xl font-semibold mt-6">What Data We Collect from Children</h3>
          <p>
            For users under the age of 13, we limit data collection to the absolute minimum required for game functionality. We collect:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li><strong>In-game Nicknames:</strong> Chosen by the user to identify themselves on local or cloud leaderboards.</li>
            <li><strong>Game Scores &amp; Progress:</strong> Numerical data used to track player achievements.</li>
            <li><strong>Device Identifiers:</strong> Anonymous IDs used solely for internal operations, such as maintaining game state and fraud prevention.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Parental Rights &amp; Control</h3>
          <p>
            We do not knowingly collect contact information (like email or phone numbers) from children under 13. Parents or guardians have the following rights:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-2">
            <li>To review the data we have stored for their child.</li>
            <li>To request the immediate deletion of their child's nickname and score.</li>
            <li>To refuse further collection or use of their child's information.</li>
          </ul>
          <p className="mt-4">
            To exercise these rights, parents can use our <a href="https://forms.gle/Ej5QUr2dYJatiefK6" target="_blank" rel="noopener noreferrer" className="underline text-amber-300 hover:text-amber-200">Data Deletion Request Form</a> or contact us directly at <strong>saywhaaatapp@gmail.com</strong>. We will verify the request using the child's nickname and score and process the deletion within 30 days.
          </p>

          <h3 className="text-xl font-semibold mt-6">Third-Party Services</h3>
          <p>
            We do not share children's personal information with third parties for marketing or advertising purposes. Any third-party SDKs used (such as Firebase for data storage and Google AdMob configured for non-personalized ads) are configured to be compliant with children’s privacy laws and do not track users under 13 for behavioral advertising.
          </p>

          <h2 className="text-2xl font-bold mt-8">7. Data Deletion and User Rights</h2>
          <p>
            Although "Say Whaaat?" does not require a formal user account to play, we collect limited guest data (such as Nicknames and Game Scores) which is stored in our cloud database to provide core game functionality and leaderboards.
          </p>
          <p className="mt-4">
            In accordance with Google Play policies and data protection regulations, you have the right to request the permanent deletion of this data at any time. Because this data is not linked to an email login, we process these requests manually to ensure the correct data is removed.
          </p>
          <p className="mt-4">
            To request the deletion of your guest data, please fill out our <a href="https://forms.gle/Ej5QUr2dYJatiefK6" target="_blank" rel="noopener noreferrer" className="underline text-amber-300 hover:text-amber-200">Data Deletion Request Form</a>. You will be asked to provide your in-game Nickname and your approximate current score so that we can identify and verify your specific entry. Once verified, your data will be permanently deleted from our servers within 30 days.
          </p>

          <h2 className="text-2xl font-bold mt-8">8. European (EEA/UK) &amp; Regional Privacy Rights (GDPR)</h2>
          <p>
            If you are located in the European Economic Area (EEA) or the United Kingdom (UK), you are shown a Google User Messaging Platform (UMP) consent prompt when using the app. This prompt allows you to choose between personalized or non-personalized ads and to manage or withdraw your consent at any time.
          </p>
          <p className="mt-4">
            Our multiplayer game lobby database is hosted in the European Union (<code>europe-west1</code>). Under the General Data Protection Regulation (GDPR) and applicable regional privacy laws, you have the right to request access to your data, request deletion of your data, or object to its processing. You can exercise these rights at any time by contacting us at <strong>saywhaaatapp@gmail.com</strong> or by submitting our <a href="https://forms.gle/Ej5QUr2dYJatiefK6" target="_blank" rel="noopener noreferrer" className="underline text-amber-300 hover:text-amber-200">Data Deletion Request Form</a>.
          </p>

          <h2 className="text-2xl font-bold mt-8">9. Changes to This Privacy Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes.
          </p>

          <h2 className="text-2xl font-bold mt-8">10. Contact Us</h2>
          <p>
            If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at <strong>saywhaaatapp@gmail.com</strong>.
          </p>
        </div>
        <div className="text-center mt-8">
          <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest py-2.5 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-all active:scale-95 shadow-md">
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
