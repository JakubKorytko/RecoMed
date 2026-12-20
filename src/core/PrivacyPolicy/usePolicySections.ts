import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';
import type { LegalSectionData } from '@components/LegalDocument/types';

function usePolicySections(): LegalSectionData[] {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const titles = contentGroup('privacyAndPolicy.sectionTitles');

  const all: (LegalSectionData | null)[] = [
    {
      id: 'informationWeCollect',
      icon: 'finger-print-outline',
      color: colors.primary[500],
      title: titles.informationWeCollect,
      content: content('privacyAndPolicy.informationWeCollect'),
    },
    {
      id: 'howWeUseYourInformation',
      icon: 'construct-outline',
      color: colors.info,
      title: titles.howWeUseYourInformation,
      content: content('privacyAndPolicy.howWeUseYourInformation'),
    },
    {
      id: 'informationSharing',
      icon: 'share-social-outline',
      color: colors.warning,
      title: titles.informationSharing,
      content: content('privacyAndPolicy.informationSharing'),
    },
    shouldShowBoldStatements('dataSecurity')
      ? {
          id: 'dataSecurity',
          icon: 'shield-checkmark-outline',
          color: colors.success,
          title: titles.dataSecurity,
          content: content('privacyAndPolicy.dataSecurity'),
        }
      : null,
    {
      id: 'yourRights',
      icon: 'person-outline',
      color: colors.specializations.neurology,
      title: titles.yourRights,
      content: content('privacyAndPolicy.yourRights'),
    },
    {
      id: 'dataRetention',
      icon: 'globe-outline',
      color: colors.specializations.oncology,
      title: titles.dataRetention,
      content: content('privacyAndPolicy.dataRetention'),
    },
    {
      id: 'updatesToThisPolicy',
      icon: 'notifications-outline',
      color: colors.text.secondary,
      title: titles.updatesToThisPolicy,
      content: content('privacyAndPolicy.updatesToThisPolicy'),
    },
  ];

  return all.filter((s): s is LegalSectionData => s !== null);
}

export default usePolicySections;
