/**
 * Select Field Component
 * Dropdown select field based on FieldType.SELECT
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
} from 'react-native';
import type { BaseFieldComponentProps } from './FieldComponentProps';

export const SelectField: React.FC<BaseFieldComponentProps> = ({
  field,
  value,
  onChange,
  error,
  validation,
  featureFlags,
}) => {
  const [dropdownVisible, setDropdownVisible] = useState(false);

  // Apply feature flags
  const isVisible = featureFlags?.visible !== false;
  const isEnabled = featureFlags?.enabled !== false;

  if (!isVisible) {
    return null;
  }

  const selectedOption = field.options?.find(opt => opt.value === value);
  const displayText =
    selectedOption?.label || field.placeholder || 'Select an option';

  const handleSelect = (optionValue: string | number) => {
    if (onChange) {
      onChange(optionValue);
    }
    setDropdownVisible(false);
  };

  return (
    <View style={styles.container}>
      {field.label && <Text style={styles.label}>{field.label}</Text>}
      <View style={styles.dropdownWrapper}>
        <TouchableOpacity
          style={[
            styles.dropdownButton,
            error && styles.dropdownButtonError,
            !isEnabled && styles.dropdownButtonDisabled,
          ]}
          onPress={() => isEnabled && setDropdownVisible(true)}
          disabled={!isEnabled}
        >
          <Text
            style={[
              styles.dropdownButtonText,
              !isEnabled && styles.dropdownButtonTextDisabled,
            ]}
          >
            {displayText}
          </Text>
          <Text style={styles.arrow}>▼</Text>
        </TouchableOpacity>

        {dropdownVisible && (
          <Modal
            visible={dropdownVisible}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setDropdownVisible(false)}
          >
            <TouchableOpacity
              style={styles.modalOverlay}
              activeOpacity={1}
              onPress={() => setDropdownVisible(false)}
            >
              <View style={styles.dropdownList}>
                <FlatList
                  data={field.options || []}
                  keyExtractor={(item, index) => `${item.value}-${index}`}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.dropdownItem,
                        value === item.value && styles.dropdownItemSelected,
                      ]}
                      onPress={() => handleSelect(item.value)}
                    >
                      <Text
                        style={[
                          styles.dropdownItemText,
                          value === item.value &&
                            styles.dropdownItemTextSelected,
                        ]}
                      >
                        {item.label}
                      </Text>
                      {value === item.value && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </TouchableOpacity>
                  )}
                />
              </View>
            </TouchableOpacity>
          </Modal>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {validation?.message && !error && (
        <Text style={styles.helperText}>{validation.message}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  dropdownWrapper: {
    position: 'relative',
  },
  dropdownButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 12,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownButtonError: {
    borderColor: '#dc3545',
  },
  dropdownButtonDisabled: {
    backgroundColor: '#f5f5f5',
  },
  dropdownButtonText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  dropdownButtonTextDisabled: {
    color: '#999',
  },
  arrow: {
    fontSize: 10,
    color: '#666',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderRadius: 8,
    maxHeight: 300,
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownItemSelected: {
    backgroundColor: '#f0f7ff',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownItemTextSelected: {
    fontWeight: '600',
    color: '#007AFF',
  },
  checkmark: {
    fontSize: 18,
    color: '#007AFF',
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 4,
  },
  helperText: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
  },
});
