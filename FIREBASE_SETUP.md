# Firebase setup (shared across both sites)

The account UI is present but disabled: `firebase-config.js` has placeholder values and `enablePublicAccounts` is `false`, so no email or password is collected or stored yet.

## Connect Firebase

1. With a parent/guardian, create a Firebase project and register a Web app. Enable **Authentication → Email/Password** and email verification, and create a **Cloud Firestore** database.
2. Add both websites to Firebase Authentication's authorized domains: `donyermisin.com`, `www.donyermisin.com`, `donyermisin-1.github.io`, and, once your DNS is configured, `donyermisin.store` (and `www.donyermisin.store` if used).
3. Copy only the Web app config (`apiKey`, `authDomain`, `projectId`, `appId`) into `firebase-config.js` in **both repos**, using the same project values. Web config is public; never copy service-account JSON/private keys or Admin SDK secrets into either site.
4. Install Firebase CLI, sign into your own account, select your project, then deploy the included Firestore rules: `firebase deploy --only firestore:rules`.
5. Review your privacy notice and sign-up choices with a parent/guardian. Only after that, set `enablePublicAccounts` to `true` in `firebase-config.js` in both repos.

One Firebase project shares the same Auth user directory across both sites. Each site still has its own browser session. Firestore stores only each user's display name and creation timestamp under `/users/{uid}`; the security rules allow that user to access only their own profile. Firebase Auth handles the password; the password is never written to Firestore.

Do not change Firestore rules to public read/write. Test rules before enabling sign-ups.
