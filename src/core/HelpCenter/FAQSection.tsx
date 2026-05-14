import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import SectionTitle from '@components/SectionTitle';
import FAQItem from '#app/HelpCenter/FAQItem';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { FAQSectionProps } from './types';

function FAQSection({
  filteredFAQ,
  openFAQ,
  setOpenFAQ,
  searchQuery,
}: FAQSectionProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.section}>
      <SectionTitle title={content('helpCenter.faq')} />
      <Card style={styles.faqCard}>
        {filteredFAQ.length === 0 ? (
          <Text style={[styles.noResults, { color: colors.text.tertiary }]}>
            {content('helpCenter.noResults', searchQuery)}
          </Text>
        ) : (
          filteredFAQ.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFAQ === index}
              onToggle={() => setOpenFAQ(openFAQ === index ? null : index)}
            />
          ))
        )}
      </Card>
    </View>
  );
}

export default FAQSection;
