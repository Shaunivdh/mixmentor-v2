import { Pressable, StyleSheet, Text } from 'react-native';

interface IngredientChipProps {
  label: string;
  selected?: boolean;
  removable?: boolean;
  onPress?: () => void;
}

export function IngredientChip({ label, selected = false, removable = false, onPress }: IngredientChipProps) {
  return (
    <Pressable onPress={onPress} style={[styles.base, selected ? styles.selected : styles.unselected]}>
      <Text style={[styles.text, selected ? styles.selectedText : styles.unselectedText]}>
        {label}
        {removable ? '  ×' : ''}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  selected: {
    backgroundColor: '#1f2937',
    borderColor: '#1f2937',
  },
  unselected: {
    backgroundColor: '#f3f4f6',
    borderColor: '#d1d5db',
  },
  text: {
    fontSize: 13,
    fontWeight: '500',
  },
  selectedText: {
    color: '#ffffff',
  },
  unselectedText: {
    color: '#111827',
  },
});
