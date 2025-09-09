import React, { useState, useEffect, useRef } from 'react';
import { View, Dimensions, Modal, Text, TouchableOpacity, Animated } from 'react-native';
import { LineChart, BarChart, StackedBarChart } from 'react-native-chart-kit';
import Svg, { Circle } from 'react-native-svg';

const screenWidth = Dimensions.get('window').width - 32;

const chartConfigBase = {
  backgroundGradientFrom: '#fff',
  backgroundGradientTo: '#fff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(46,125,50, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0,0,0, ${opacity})`,
  style: { borderRadius: 12 },
  propsForDots: { r: '4', strokeWidth: '2' }
};

export const AnimatedContainer = ({ children, delay=0 }: any) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 450, delay, useNativeDriver: true }).start();
    Animated.timing(translateY, { toValue: 0, duration: 450, delay, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
};

export const LineGraph = ({ data, onPointPress, delay }: any) => {
  const chartData = { labels: data.labels, datasets: [{ data: data.values }] };
  return (
    <AnimatedContainer delay={delay}>
      <LineChart
        data={chartData}
        width={screenWidth}
        height={220}
        yAxisSuffix=""
        chartConfig={{...chartConfigBase, color: (opacity=1)=>`rgba(30,136,229, ${opacity})`}}
        bezier
        style={{ borderRadius: 12 }}
        onDataPointClick={(dp) => onPointPress && onPointPress(dp)}
      />
    </AnimatedContainer>
  );
};

export const AreaGraph = ({ data, onPointPress, delay }: any) => {
  const chartData = { labels: data.labels, datasets: [{ data: data.values }] };
  return (
    <AnimatedContainer delay={delay}>
      <LineChart
        data={chartData}
        width={screenWidth}
        height={200}
        yAxisSuffix=""
        chartConfig={{
          ...chartConfigBase,
          color: (opacity=1)=>`rgba(255,99,132, ${opacity})`,
          propsForBackgroundLines: { strokeDasharray: '' }
        }}
        bezier
        style={{ borderRadius: 12 }}
        withShadow={true}
        onDataPointClick={(dp) => onPointPress && onPointPress(dp)}
      />
    </AnimatedContainer>
  );
};

export const BarGraph = ({ data, onBarPress, delay }: any) => {
  const chartData = { labels: data.labels, datasets: [{ data: data.values }] };
  return (
    <AnimatedContainer delay={delay}>
      <BarChart
        data={chartData}
        width={screenWidth}
        height={220}
        yAxisLabel=""
        yAxisSuffix=""
        chartConfig={{
          ...chartConfigBase,
          color: (opacity=1)=>`rgba(30,136,229, ${opacity})`
        }}
        style={{ borderRadius: 12 }}
        fromZero
        showValuesOnTopOfBars
      />
    </AnimatedContainer>
  );
};

export const StackedBar = ({ data, delay }: any) => {
  const chartData = { labels: data.labels, legend: data.legend, data: data.datasets, barColors: data.colors };
  return (
    <AnimatedContainer delay={delay}>
      <StackedBarChart
        data={chartData}
        width={screenWidth}
        height={220}
        chartConfig={{
          ...chartConfigBase,
          color: (opacity=1)=>`rgba(63,81,181, ${opacity})`
        }}
        style={{ borderRadius: 12 }}
        hideLegend={false}
      />
    </AnimatedContainer>
  );
};

export const ActivityRings = ({ progress, delay=0 }: any) => {
  // Simple animated scale + opacity effect to reveal the rings
  const scale = useRef(new Animated.Value(0.7)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, { toValue: 1, duration: 700, delay, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 500, delay, useNativeDriver: true })
    ]).start();
  }, []);

  const size = 120;
  const stroke = 10;
  const center = size / 2;
  const radiusBase = (size - stroke) / 2;

  return (
    <Animated.View style={{transform:[{scale}], opacity}}>
      <Svg width={size} height={size}>
        {progress.map((p: any, i: number) => {
          const radius = radiusBase - i * (stroke + 6);
          const circumference = 2 * Math.PI * radius;
          const dash = circumference * p.value;
          // Render static background + foreground arc (not animated stroke offset for simplicity)
          return (
            <React.Fragment key={i}>
              <Circle cx={center} cy={center} r={radius} stroke="#eee" strokeWidth={stroke} fill="none" />
              <Circle
                cx={center}
                cy={center}
                r={radius}
                stroke={p.color}
                strokeWidth={stroke}
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeLinecap="round"
                fill="none"
                rotation="-90"
                origin={`${center}, ${center}`}
              />
            </React.Fragment>
          );
        })}
      </Svg>
    </Animated.View>
  );
};

export const DataPointTooltip = ({ visible, onClose, label, value }: any) => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={{flex:1, backgroundColor:'rgba(0,0,0,0.35)', alignItems:'center', justifyContent:'center'}}>
        <View style={{backgroundColor:'#fff', padding:16, borderRadius:8, minWidth:200}}>
          <Text style={{fontWeight:'700'}}>{label}</Text>
          <Text style={{marginTop:8}}>{value}</Text>
          <TouchableOpacity onPress={onClose} style={{marginTop:12, alignSelf:'flex-end'}}>
            <Text style={{color:'#007bff'}}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
