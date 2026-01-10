import values from '@src/values';
import { merge, squash } from '@src/content/helpers';

const { _ } = squash;

const physician = {
  title: 'Physician Profile',
  loadingProfile: 'Loading profile...',
  notFound: {
    title: 'Physician Not Found',
    message: 'Physician not found',
  },
  yearsOfExperience: (years: number) => `${years} years of experience`,
  message: 'Message',
  follow: 'Follow',
  following: 'Following',
  cases: 'Cases',
  discussions: 'Discussions',
  reputation: 'Reputation',
  about: 'About',
  memberSince: 'Member since',
  noCases: 'No cases shared yet',
  noDiscussions: 'No discussions started yet',
  options: {
    title: 'Options',
    message: 'What would you like to do?',
    shareProfile: 'Share Profile',
    reportUser: 'Report User',
    blockUser: 'Block User',
  },
  shareProfile: {
    title: 'Profile Link Copied',
    message: 'Profile link has been copied to your clipboard.',
    shareMessage: (name: string, specialization: string, hospital: string) =>
      squash(
        `Check out ${name}'s profile on ${values.appName}!`,
        _,
        `${specialization} at ${hospital}`,
        _,
        `Open in ${values.appName} app to connect.`,
      ),
  },
  reportUser: {
    title: 'Report User',
    message: 'Please select a reason for reporting this user.',
    reasons: {
      inappropriateContent: 'Inappropriate Content',
      spam: 'Spam',
      fakeProfile: 'Fake Profile',
      other: 'Other',
    },
    submitted: {
      title: 'Report Submitted',
      message: 'Thank you for your report. Our team will review it shortly.',
    },
  },
  blockUser: {
    title: 'Block User?',
    message: (name: string) =>
      merge(
        `Are you sure you want to block ${name}?`,
        "They won't be able to message you or see your activity.",
      ),
    blocked: {
      title: 'User Blocked',
      message: (name: string) => `${name} has been blocked.`,
    },
    block: 'Block',
  },
  all: {
    title: 'All Physicians',
    registered: (count: number) => `${count} registered`,
    loadingPhysicians: 'Loading physicians...',
    searchPlaceholder: 'Search physicians...',
    physiciansOnline: (count: number) => `${count} physicians online`,
    sortBy: 'Sort by:',
    reputation: 'Reputation',
    name: 'Name',
    online: 'Online',
    noPhysiciansFound: 'No physicians found',
    filters: {
      all: 'All',
      cardiology: 'Cardiology',
      neurology: 'Neurology',
      oncology: 'Oncology',
      pediatrics: 'Pediatrics',
      surgery: 'Surgery',
      radiology: 'Radiology',
    },
  },
} as const;

export default physician;
