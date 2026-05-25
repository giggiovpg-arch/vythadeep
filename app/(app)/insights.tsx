import { ScrollView, View } from 'react-native';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { SectionHeader } from '@/src/design/components/SectionHeader';
import { MotiView } from '@/src/design/moti';
import { SkeletonCard } from '@/src/design/components/Skeleton';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useInsight } from '@/src/features/insights/hooks/useInsight';
import { useGenerateInsight } from '@/src/features/insights/hooks/useGenerateInsight';
import { InsightCard } from '@/src/features/insights/components/InsightCard';
import type { InsightKind } from '@/src/types';

const analysisCards: {
  kind: InsightKind;
  title: string;
  icon: string;
  color: string;
  description: string;
}[] = [
  {
    kind: 'recovery',
    title: strings.insights.recovery,
    icon: '💚',
    color: colors.cyan,
    description: 'Análise de VFC, FCR e tendências de recuperação nos últimos 14 dias',
  },
  {
    kind: 'training',
    title: strings.insights.training,
    icon: '🏋️',
    color: colors.violet,
    description: 'Análise de volume, intensidade e progressão dos seus treinos',
  },
  {
    kind: 'sleep',
    title: strings.insights.sleep,
    icon: '😴',
    color: colors.magenta,
    description: 'Análise de consistência, fases e qualidade do sono',
  },
  {
    kind: 'weekly_review',
    title: strings.insights.weeklyReview,
    icon: '📊',
    color: colors.teal,
    description: 'Síntese completa da semana com recomendações',
  },
];

export default function InsightsScreen() {
  const { data: dailyBrief, isLoading: briefLoading } = useInsight('daily_brief');
  const { data: weeklyNarrative, isLoading: narrativeLoading } = useInsight('weekly_narrative');
  const generateInsight = useGenerateInsight();

  const handleGenerate = (kind: InsightKind) => {
    generateInsight.mutate(kind);
  };

  const isGenerating = generateInsight.isPending;

  return (
    <AuroraBackground>
      <ScrollView
        contentContainerStyle={{ paddingBottom: spacing.huge }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: spacing.base, paddingTop: spacing.section }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: spacing.section,
            }}
          >
            <Text variant="h2">{strings.insights.title}</Text>
            <Badge label="IA" color={colors.violet} size="md" variant="filled" />
          </View>

          <SectionHeader title={strings.insights.dailyBrief} variant="card" />
          <GlassCard
            glowColor={colors.violet}
            intensity={0.06}
            style={{ marginBottom: spacing.section }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.tight,
                marginBottom: spacing.base,
              }}
            >
              <Badge label="Hoje" color={colors.violet} size="sm" variant="filled" />
              <Badge label="Claude" color={colors.magenta} size="sm" variant="outlined" />
            </View>
            {briefLoading ? (
              <SkeletonCard />
            ) : dailyBrief ? (
              <MotiView
                from={{ opacity: 0, translateY: 8 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400 }}
              >
                <Text variant="body" color={colors.textSecondary}>
                  {dailyBrief.content.length > 400
                    ? dailyBrief.content.slice(0, 400) + '...'
                    : dailyBrief.content}
                </Text>
              </MotiView>
            ) : (
              <Text variant="body" color={colors.textSecondary}>
                Seu resumo diário ainda não foi gerado hoje. Toque no botão abaixo para gerar uma
                análise personalizada baseada nos seus dados fisiológicos.
              </Text>
            )}
            <View style={{ flexDirection: 'row', gap: spacing.tight, marginTop: spacing.base }}>
              <Button
                variant="primary"
                size="md"
                label={
                  isGenerating && generateInsight.variables === 'daily_brief'
                    ? strings.insights.generating
                    : dailyBrief
                      ? strings.insights.regeneration
                      : strings.insights.generate
                }
                onPress={() => handleGenerate('daily_brief')}
                loading={isGenerating && generateInsight.variables === 'daily_brief'}
                disabled={isGenerating}
              />
            </View>
          </GlassCard>

          <SectionHeader title="Análises" variant="card" />
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: spacing.tight,
              marginBottom: spacing.section,
            }}
          >
            {analysisCards.map((card) => {
              const { data: insight } = useInsight(card.kind);
              return (
                <MotiView
                  key={card.kind}
                  from={{ opacity: 0, translateY: 12 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{ type: 'timing', duration: 400 }}
                  style={{ width: '100%' }}
                >
                  <InsightCard
                    kind={card.kind}
                    title={card.title}
                    icon={card.icon}
                    color={card.color}
                    description={card.description}
                    content={insight?.content ?? null}
                    generatedAt={insight?.generated_at ?? null}
                    isLoading={isGenerating && generateInsight.variables === card.kind}
                    isError={false}
                    onGenerate={() => handleGenerate(card.kind)}
                    onRetry={() => handleGenerate(card.kind)}
                  />
                </MotiView>
              );
            })}
          </View>

          <SectionHeader title={strings.insights.weeklyNarrative} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.tight,
                marginBottom: spacing.base,
              }}
            >
              <Badge label="Claude" color={colors.magenta} size="sm" variant="outlined" />
              {weeklyNarrative && (
                <Badge label="Gerada" color={colors.teal} size="sm" variant="outlined" />
              )}
            </View>
            {narrativeLoading ? (
              <SkeletonCard />
            ) : weeklyNarrative ? (
              <MotiView
                from={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ type: 'timing', duration: 400 }}
              >
                <Text variant="body" color={colors.textSecondary} numberOfLines={8}>
                  {weeklyNarrative.content}
                </Text>
              </MotiView>
            ) : (
              <Text variant="body" color={colors.textSecondary}>
                A narrativa semanal ainda não foi gerada para esta semana. Gere um resumo completo
                dos seus dados de treino, sono e recuperação.
              </Text>
            )}
            <View style={{ flexDirection: 'row', gap: spacing.tight, marginTop: spacing.base }}>
              <Button
                variant="primary"
                size="md"
                label={
                  isGenerating && generateInsight.variables === 'weekly_narrative'
                    ? strings.insights.generating
                    : weeklyNarrative
                      ? strings.insights.regeneration
                      : strings.insights.generate
                }
                onPress={() => handleGenerate('weekly_narrative')}
                loading={isGenerating && generateInsight.variables === 'weekly_narrative'}
                disabled={isGenerating}
              />
            </View>
          </GlassCard>
        </View>
      </ScrollView>
    </AuroraBackground>
  );
}
