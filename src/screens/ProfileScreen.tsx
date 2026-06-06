import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenContainer } from '../components/ScreenContainer';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';
import { useStore } from '../store/useStore';
import { Settings, LogOut, Wallet, TrendingUp, Target, Bell, Shield, CreditCard } from 'lucide-react-native';

export const ProfileScreen: React.FC = () => {
  const { user, assets, monthlySummary, logout } = useStore();
  const totalNetWorth = assets.reduce((sum, asset) => sum + asset.value, 0);

  const settingsOptions = [
    { icon: Bell, title: 'Notifications', color: '#8B5CF6' },
    { icon: Shield, title: 'Security', color: '#06B6D4' },
    { icon: CreditCard, title: 'Payment Methods', color: '#10B981' },
    { icon: Settings, title: 'App Settings', color: '#F59E0B' },
  ];

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <LinearGradient
            colors={['#8B5CF6', '#06B6D4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarGradient}
          >
            <Image source={{ uri: user?.avatar }} style={styles.avatar} />
          </LinearGradient>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <Text style={styles.userPhone}>{user?.phone}</Text>
          </View>
        </View>

        <GlassCard style={styles.statsCard}>
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <LinearGradient
                colors={['#8B5CF6', '#A78BFA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statIcon}
              >
                <Wallet size={20} color="#fff" />
              </LinearGradient>
              <Text style={styles.statLabel}>Net Worth</Text>
              <Text style={styles.statValue}>${totalNetWorth.toLocaleString()}</Text>
            </View>
            <View style={styles.statItem}>
              <LinearGradient
                colors={['#10B981', '#34D399']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statIcon}
              >
                <TrendingUp size={20} color="#fff" />
              </LinearGradient>
              <Text style={styles.statLabel}>Monthly Income</Text>
              <Text style={styles.statValue}>${user?.monthlyIncome?.toLocaleString()}</Text>
            </View>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <LinearGradient
                colors={['#06B6D4', '#22D3EE']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statIcon}
              >
                <Target size={20} color="#fff" />
              </LinearGradient>
              <Text style={styles.statLabel}>Savings Target</Text>
              <Text style={styles.statValue}>${user?.savingsTarget?.toLocaleString()}</Text>
            </View>
            <View style={styles.statItem}>
              <LinearGradient
                colors={['#F59E0B', '#FBBF24']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statIcon}
              >
                <Wallet size={20} color="#fff" />
              </LinearGradient>
              <Text style={styles.statLabel}>Savings Rate</Text>
              <Text style={styles.statValue}>{monthlySummary.savingsRate}%</Text>
            </View>
          </View>
        </GlassCard>

        <Text style={styles.sectionTitle}>Assets Summary</Text>
        <GlassCard style={styles.assetsCard}>
          {assets.map((asset) => (
            <View key={asset.id} style={styles.assetRow}>
              <View style={[styles.assetDot, { backgroundColor: asset.color }]} />
              <Text style={styles.assetName}>{asset.name}</Text>
              <Text style={styles.assetValue}>${asset.value.toLocaleString()}</Text>
            </View>
          ))}
        </GlassCard>

        <Text style={styles.sectionTitle}>Settings</Text>
        <GlassCard style={styles.settingsCard}>
          {settingsOptions.map((option, index) => (
            <TouchableOpacity key={index} style={styles.settingRow}>
              <LinearGradient
                colors={[option.color, `${option.color}80`]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.settingIcon}
              >
                <option.icon size={20} color="#fff" />
              </LinearGradient>
              <Text style={styles.settingTitle}>{option.title}</Text>
            </TouchableOpacity>
          ))}
        </GlassCard>

        <GradientButton
          title="Logout"
          onPress={logout}
          style={styles.logoutButton}
          textStyle={styles.logoutButtonText}
        />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 4,
    marginBottom: 16,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 46,
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  userPhone: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  statsCard: {
    marginBottom: 24,
    padding: 20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  statDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },
  assetsCard: {
    marginBottom: 24,
    padding: 16,
  },
  assetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  assetDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  assetName: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  assetValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  settingsCard: {
    marginBottom: 24,
    padding: 8,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
  },
  logoutButton: {
    marginBottom: 24,
  },
  logoutButtonText: {
    color: '#fff',
  },
});
