import values from '@src/values';
import { merge, squash } from '@src/content/helpers';

const { _ } = squash;

const physician = {
  title: 'Physician Profile',
  notFound: {
    title: 'Physician Not Found',
    message: 'Physician not found',
  },
  yearsOfExperience: (years: number) => `${years} years of experience`,
  banReasonFromProfile: 'Banned from the profile page',
  message: 'Message',
  report: 'Report',
  follow: 'Follow',
  following: 'Following',
  cases: 'Cases',
  casesInvolved: 'Cases involved',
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
        specialization ? `${specialization} at ${hospital}` : hospital,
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
  banDuration: {
    title: 'Select Ban Duration',
    message: (name: string) => `Choose ban duration for ${name}.`,
    options: {
      oneWeek: '1 week',
      twoWeeks: '2 weeks',
      oneMonth: '1 month',
      threeMonths: '3 months',
      permanent: 'Permanent',
    },
  },
  messagesOff: {
    title: 'Messages are turned off',
    message: 'This physician does not accept new messages.',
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
    unblock: 'Unblock',
    unblockTitle: 'Unblock User?',
    unblockMessage: (name: string) => `Do you want to unblock ${name}?`,
    cannotMessage:
      'Messaging is unavailable because one user has blocked the other.',
    block: 'Block',
    confirmBlock: 'Click again to block',
  },
  all: {
    title: 'All Physicians',
    registered: (count: number) => `${count} registered`,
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
