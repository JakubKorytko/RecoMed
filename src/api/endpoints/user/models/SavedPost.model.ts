interface SavedPost {
  targetType: 'case' | 'discussion';
  targetId: number;
  title: string;
  authorName: string;
  savedAt: string;
}

export default SavedPost;
