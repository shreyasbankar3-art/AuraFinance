import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenContainer } from '../components/ScreenContainer';
import { GlassCard } from '../components/GlassCard';
import { NetWorthCircle } from '../components/NetWorthCircle';
import { AnimatedMetricCard } from '../components/AnimatedMetricCard';
import { useStore } from '../store/useStore';
import { Bell, User } from 'lucide-react-native';

export const HomeScreen: React.FC = () => {
  const { user, assets, monthlySummary } = useStore();
  const totalNetWorth = assets.reduce((sum, asset) => sum + asset.value, 0);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user?.name}</Text>
          </View>
          <View style={styles.headerRight}>
            <View style={styles.avatarContainer}>
              <Image source={{ uri: user?.avatar }} style={styles.avatar} />
            </View>
            <View style={styles.notificationIcon}>
              <Bell size={24} color="#fff" />
              <View style={styles.notificationBadge} />
            </View>
          </View>
        </View>

        <View style={styles.netWorthContainer}>
          <NetWorthCircle netWorth={totalNetWorth} size={220} />
        </View>

        <Text style={styles.sectionTitle}>Your Assets</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.assetsScroll}>
          {assets.map((asset, index) => (
            <AnimatedMetricCard
              key={asset.id}
              title={asset.name}
              value={`$${asset.value.toLocaleString()}`}
              icon={asset.icon}
              color={asset.color}
              delay={index * 100}
            />
          ))}
        </ScrollView>

        <View style={styles.summaryContainer}>
          <GlassCard style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <LinearGradient
                  colors={['#10B981', '#059669']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.summaryIcon}
                >
                  <Text style={styles.summaryIconText}>↓</Text>
                </LinearGradient>
                <Text style={styles.summaryLabel}>Monthly Income</Text>
                <Text style={styles.summaryValue}>${monthlySummary.income.toLocaleString()}</Text>
              </View>
              <View style={styles.summaryItem}>
                <LinearGradient
                  colors={['#EF4444', '#DC2626']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.summaryIcon}
                >
                  <Text style={styles.summaryIconText}>↑</Text>
                </LinearGradient>
                <Text style={styles.summaryLabel}>Monthly Expense</Text>
                <Text style={styles.summaryValue}>${monthlySummary.expenses.toLocaleString()}</Text>
              </View>
            </View>
            <View style={styles.savingsRateCard}>
              <Text style={styles.savingsRateLabel}>Savings Rate</Text>
              <Text style={styles.savingsRateValue}>{monthlySummary.savingsRate}%</Text>
            </View>
          </GlassCard>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.5)',
    marginRight: 12,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  netWorthContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },
  assetsScroll: {
    marginBottom: 24,
  },
  summaryContainer: {
    marginBottom: 24,
  },
  summaryCard: {
    padding: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  summaryIconText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  summaryLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  savingsRateCard: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  savingsRateLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  savingsRateValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#8B5CF6',
  },
});
