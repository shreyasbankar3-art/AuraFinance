import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { ScreenContainer } from '../components/ScreenContainer';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';
import { useStore } from '../store/useStore';
import { Plus, X, Target } from 'lucide-react-native';

export const GoalsScreen: React.FC = () => {
  const { goals, addGoal } = useStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleAddGoal = () => {
    if (name && targetAmount) {
      addGoal({
        id: Date.now().toString(),
        name,
        targetAmount: parseFloat(targetAmount),
        currentAmount: 0,
        deadline: deadline || '2024-12-31',
        icon: 'target',
        color: '#8B5CF6',
      });
      setName('');
      setTargetAmount('');
      setDeadline('');
      setModalVisible(false);
    }
  };

  const AnimatedProgress = Animated.createAnimatedComponent(View);

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Savings Goals</Text>
        <Text style={styles.subtitle}>Track your financial targets</Text>

        {goals.map((goal, index) => {
          const progress = goal.currentAmount / goal.targetAmount;
          const progressValue = useSharedValue(0);

          React.useEffect(() => {
            progressValue.value = withTiming(progress, {
              duration: 1000,
              easing: Easing.out(Easing.cubic),
            });
          }, []);

          const animatedWidth = useAnimatedStyle(() => ({
            width: `${progressValue.value * 100}%`,
          }));

          return (
            <GlassCard key={goal.id} style={styles.goalCard}>
              <View style={styles.goalHeader}>
                <LinearGradient
                  colors={[goal.color, `${goal.color}80`]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.goalIcon}
                >
                  <Target size={24} color="#fff" />
                </LinearGradient>
                <View style={styles.goalInfo}>
                  <Text style={styles.goalName}>{goal.name}</Text>
                  <Text style={styles.goalDeadline}>Target: {goal.deadline}</Text>
                </View>
              </View>

              <View style={styles.progressContainer}>
                <AnimatedProgress style={[styles.progressBar, animatedWidth]} />
              </View>

              <View style={styles.goalAmounts}>
                <View>
                  <Text style={styles.amountLabel}>Saved</Text>
                  <Text style={styles.amountValue}>${goal.currentAmount.toLocaleString()}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.amountLabel}>Target</Text>
                  <Text style={styles.amountValue}>${goal.targetAmount.toLocaleString()}</Text>
                </View>
              </View>

              <Text style={styles.progressText}>{Math.round(progress * 100)}% Complete</Text>
            </GlassCard>
          );
        })}

        <TouchableOpacity style={styles.addGoalButton} onPress={() => setModalVisible(true)}>
          <LinearGradient
            colors={['#8B5CF6', '#06B6D4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.addGoalGradient}
          >
            <Plus size={24} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.addGoalText}>Add New Goal</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <GlassCard style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Create New Goal</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Goal Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Emergency Fund"
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Target Amount</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter amount"
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                value={targetAmount}
                onChangeText={setTargetAmount}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Deadline</Text>
              <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                value={deadline}
                onChangeText={setDeadline}
              />
            </View>

            <GradientButton title="Create Goal" onPress={handleAddGoal} style={styles.modalButton} />
          </GlassCard>
        </View>
      </Modal>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 24,
  },
  goalCard: {
    marginBottom: 16,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  goalIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  goalInfo: {
    flex: 1,
  },
  goalName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  goalDeadline: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  progressContainer: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  goalAmounts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  amountLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  amountValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B5CF6',
    textAlign: 'right',
  },
  addGoalButton: {
    marginTop: 24,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  addGoalGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  addGoalText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  modalButton: {
    marginTop: 8,
  },
});
