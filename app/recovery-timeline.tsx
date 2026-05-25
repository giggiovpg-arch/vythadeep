import { View } from 'react-native';
import { router } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Badge } from '@/src/design/components/Badge';
import { Button } from '@/src/design/components/Button';
import { MotiView, MotiScrollView } from '@/src/design/moti';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useTimelineData, type TimelineEvent } from '@/src/features/recovery/hooks/useTimelineData';

export default function RecoveryTimelineScreen() {
  const { data: events } = useTimelineData();

  return (
    <AuroraBackground>
      <MotiScrollView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'timing', duration: 500 }}
        contentContainerStyle={{
          paddingHorizontal: spacing.base,
          paddingTop: spacing.section,
          paddingBottom: spacing.huge,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={headerStyle}>
          <View>
            <Text variant="h2">{strings.recoveryTimeline.title}</Text>
            <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginTop: 4 }}>
              {strings.recoveryTimeline.subtitle}
            </Text>
          </View>
          <Button
            variant="ghost"
            size="sm"
            label={strings.common.close}
            onPress={() => router.back()}
          />
        </View>

        <View style={{ position: 'relative', marginTop: spacing.major }}>
          <View style={timelineLineStyle} />

          {events && events.length > 0
            ? events.map((event, index) => {
                const isLast = index === events.length - 1;

                if (event.connection) {
                  return (
                    <MotiView
                      key={index}
                      from={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ type: 'timing', delay: index * 100, duration: 300 }}
                      style={connectionNoteStyle}
                    >
                      <Text variant="caption" color={colors.textMuted} style={{ textAlign: 'center' }}>
                        {event.connection}
                      </Text>
                    </MotiView>
                  );
                }
                const isEven = index % 2 === 0;
                return (
                  <MotiView
                    key={index}
                    from={{ opacity: 0, translateX: isEven ? -30 : 30 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'spring', delay: index * 100, damping: 15, stiffness: 150 }}
                  >
                    <View
                      style={[
                        eventRowStyle,
                        isEven ? { flexDirection: 'row' as const } : { flexDirection: 'row-reverse' as const },
                      ]}
                    >
                      <View style={{ flex: 1 }}>
                        {isEven && (
                          isLast ? (
                            <GlowingCard event={event} />
                          ) : (
                            <EventCard event={event} />
                          )
                        )}
                      </View>
                      <View style={dotColumnStyle}>
                        {isLast ? (
                          <MotiView
                            from={{ scale: 1 }}
                            animate={{ scale: 1.3 }}
                            transition={{
                              type: 'timing',
                              duration: 1200,
                              loop: true,
                              repeatReverse: true,
                            }}
                          >
                            <View style={[dotStyle, { backgroundColor: event.color }]} />
                          </MotiView>
                        ) : (
                          <View style={[dotStyle, { backgroundColor: event.color }]} />
                        )}
                      </View>
                      <View style={{ flex: 1 }}>
                        {!isEven && (
                          isLast ? (
                            <GlowingCard event={event} />
                          ) : (
                            <EventCard event={event} />
                          )
                        )}
                      </View>
                    </View>
                  </MotiView>
                );
              })
            : (
              <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center', marginTop: spacing.major }}>
                Nenhum evento registrado nos últimos 7 dias
              </Text>
            )}
        </View>
      </MotiScrollView>
    </AuroraBackground>
  );
}

function EventCard({ event }: { event: TimelineEvent }) {
  return (
    <GlassCard
      style={{
        padding: spacing.tight + 4,
        borderLeftWidth: event.type === 'effort' ? 3 : 0,
        borderLeftColor: event.type === 'effort' ? event.color : 'transparent',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.tight, marginBottom: 4 }}>
        <Text style={{ fontSize: 18 }}>{event.icon}</Text>
        <Text variant="bodyMedium">{event.title}</Text>
      </View>
      <Text variant="caption" color={colors.textSecondary}>
        {event.description}
      </Text>
      <View style={{ marginTop: spacing.tight }}>
        <Badge
          label={event.date}
          color={event.color}
          variant="outlined"
          size="sm"
        />
      </View>
    </GlassCard>
  );
}

const headerStyle = {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
} as const;

const timelineLineStyle = {
  position: 'absolute' as const,
  top: 0,
  bottom: 0,
  left: '50%' as const,
  width: 2,
  backgroundColor: colors.violet,
  opacity: 0.2,
  marginLeft: -1,
};

const eventRowStyle = {
  alignItems: 'flex-start' as const,
  marginBottom: spacing.tight,
};

const dotColumnStyle = {
  width: 24,
  alignItems: 'center' as const,
  paddingTop: 6,
};

const connectionContainerStyle = {
  alignItems: 'center' as const,
  paddingVertical: spacing.tight,
  marginBottom: spacing.tight,
};

const dotStyle = {
  width: 12,
  height: 12,
  borderRadius: 6,
};

const connectionNoteStyle = {
  alignItems: 'center' as const,
  paddingVertical: spacing.tight,
  marginVertical: spacing.tight,
  marginHorizontal: spacing.major,
  backgroundColor: 'rgba(255,255,255,0.03)',
  borderRadius: 8,
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.04)',
  borderStyle: 'dashed' as const,
};

function GlowingCard({ event }: { event: TimelineEvent }) {
  return (
    <GlassCard
      glowColor={colors.violet}
      intensity={0.1}
      style={{
        padding: spacing.tight + 4,
        borderLeftWidth: event.type === 'effort' ? 3 : 0,
        borderLeftColor: event.type === 'effort' ? event.color : 'transparent',
        borderColor: colors.violet,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.tight, marginBottom: 4 }}>
        <Text style={{ fontSize: 18 }}>{event.icon}</Text>
        <Text variant="bodyMedium">{event.title}</Text>
      </View>
      <Text variant="caption" color={colors.textSecondary}>
        {event.description}
      </Text>
      <View style={{ marginTop: spacing.tight }}>
        <Badge
          label={event.date}
          color={colors.violet}
          variant="filled"
          size="sm"
        />
      </View>
    </GlassCard>
  );
}
