import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenContainer } from '../components/ScreenContainer';
import { GlassCard } from '../components/GlassCard';
import { useStore } from '../store/useStore';
import { Lightbulb, AlertTriangle, CheckCircle, TrendingUp, BarChart3 } from 'lucide-react-native';

export const InsightsScreen: React.FC = () => {
  const { insights, monthlySummary } = useStore();

  const mockChartData = [
    { month: 'Jan', value: 4000 },
    { month: 'Feb', value: 4500 },
    { month: 'Mar', value: 3800 },
    { month: 'Apr', value: 5200 },
    { month: 'May', value: 4800 },
    { month: 'Jun', value: 5500 },
  ];

  const mockExpenseData = [
    { category: 'Food', value: 1200 },
    { category: 'Transport', value: 450 },
    { category: 'Utilities', value: 380 },
    { category: 'Entertainment', value: 600 },
    { category: 'Shopping', value: 890 },
  ];

  const getInsightIcon = (icon: string) => {
    switch (icon) {
      case 'lightbulb':
        return <Lightbulb size={24} color="#fff" />;
      case 'alert-triangle':
        return <AlertTriangle size={24} color="#fff" />;
      case 'check-circle':
        return <CheckCircle size={24} color="#fff" />;
      default:
        return <Lightbulb size={24} color="#fff" />;
    }
  };

  const getInsightColor = (type: string): [string, string] => {
    switch (type) {
      case 'tip':
        return ['#8B5CF6', '#A78BFA'];
      case 'warning':
        return ['#F59E0B', '#FBBF24'];
      case 'success':
        return ['#10B981', '#34D399'];
      default:
        return ['#8B5CF6', '#06B6D4'];
    }
  };

  const maxValue = Math.max(...mockChartData.map(d => d.value));

  const renderSimpleChart = () => {
    return (
      <View style={styles.simpleChart}>
        {mockChartData.map((item, index) => {
          const height = (item.value / maxValue) * 100;
          return (
            <View key={index} style={styles.chartColumn}>
              <View style={[styles.chartBar, { height: `${height}%` }]} />
              <Text style={styles.chartLabel}>{item.month}</Text>
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Financial Insights</Text>
        <Text style={styles.subtitle}>AI-powered financial analysis</Text>

        <GlassCard style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <TrendingUp size={20} color="#8B5CF6" />
            <Text style={styles.chartTitle}>Income Trend</Text>
          </View>
          {renderSimpleChart()}
        </GlassCard>

        <GlassCard style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <BarChart3 size={20} color="#06B6D4" style={styles.chartIcon} />
            <Text style={styles.chartTitle}>Expense Breakdown</Text>
          </View>
          <View style={styles.expenseList}>
            {mockExpenseData.map((item, index) => (
              <View key={index} style={[styles.expenseItem, index < mockExpenseData.length - 1 && styles.expenseItemMargin]}>
                <Text style={styles.expenseCategory}>{item.category}</Text>
                <View style={styles.expenseBarContainer}>
                  <View style={[styles.expenseBar, { width: `${(item.value / 1200) * 100}%` }]} />
                </View>
                <Text style={styles.expenseValue}>${item.value}</Text>
              </View>
            ))}
          </View>
        </GlassCard>

        <Text style={styles.sectionTitle}>AI Insights</Text>

        {insights.map((insight, index) => (
          <GlassCard key={insight.id} style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <LinearGradient
                colors={getInsightColor(insight.type)}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.insightIcon}
              >
                {getInsightIcon(insight.icon)}
              </LinearGradient>
              <View style={styles.insightContent}>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightDescription}>{insight.description}</Text>
              </View>
            </View>
          </GlassCard>
        ))}

        <GlassCard style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Monthly Summary</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Income</Text>
              <Text style={styles.summaryValueIncome}>${monthlySummary.income.toLocaleString()}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Expenses</Text>
              <Text style={styles.summaryValueExpense}>${monthlySummary.expenses.toLocaleString()}</Text>
            </View>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Net Savings</Text>
              <Text style={styles.summaryValueSavings}>${monthlySummary.savings.toLocaleString()}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Savings Rate</Text>
              <Text style={styles.summaryValueRate}>{monthlySummary.savingsRate}%</Text>
            </View>
          </View>
        </GlassCard>
      </ScrollView>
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
  chartCard: {
    marginBottom: 20,
    padding: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartIcon: {
    marginRight: 8,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginTop: 24,
    marginBottom: 16,
  },
  insightCard: {
    marginBottom: 12,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  insightDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
  },
  summaryCard: {
    marginTop: 24,
    marginBottom: 24,
    padding: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItem: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  summaryValueIncome: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10B981',
  },
  summaryValueExpense: {
    fontSize: 18,
    fontWeight: '700',
    color: '#EF4444',
  },
  summaryValueSavings: {
    fontSize: 18,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  summaryValueRate: {
    fontSize: 18,
    fontWeight: '700',
    color: '#06B6D4',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 16,
  },
  simpleChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
    paddingHorizontal: 8,
  },
  chartColumn: {
    flex: 1,
    alignItems: 'center',
  },
  chartBar: {
    width: 20,
    backgroundColor: '#8B5CF6',
    borderRadius: 4,
    marginBottom: 8,
  },
  chartLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  expenseList: {
  },
  expenseItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expenseItemMargin: {
    marginBottom: 12,
  },
  expenseCategory: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    width: 80,
  },
  expenseBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  expenseBar: {
    height: '100%',
    backgroundColor: '#06B6D4',
    borderRadius: 4,
  },
  expenseValue: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
  },
});
