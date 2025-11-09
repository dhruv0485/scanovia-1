import { Tabs } from "expo-router";
import React from "react";
import Svg, { Path, Circle } from 'react-native-svg';

export default function TabLayout() {
  const HomeIcon = ({ color, focused }: { color: string; focused: boolean }) => (
    <Svg width={focused ? 26 : 24} height={focused ? 26 : 24} viewBox="0 0 24 24">
      <Path
        d="M12 3l8 7v11h-6v-6h-4v6H4V10l8-7z"
        stroke={color}
        strokeWidth={focused ? 2.5 : 2}
        fill={focused ? 'rgba(14, 165, 233, 0.2)' : 'none'}
      />
    </Svg>
  );

  const LearnIcon = ({ color, focused }: { color: string; focused: boolean }) => (
    <Svg width={focused ? 26 : 24} height={focused ? 26 : 24} viewBox="0 0 24 24">
      <Path
        d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z"
        stroke={color}
        strokeWidth={focused ? 2.5 : 2}
        fill={focused ? 'rgba(14, 165, 233, 0.2)' : 'none'}
      />
    </Svg>
  );

  const ProfileIcon = ({ color, focused }: { color: string; focused: boolean }) => (
    <Svg width={focused ? 26 : 24} height={focused ? 26 : 24} viewBox="0 0 24 24">
      <Circle
        cx="12"
        cy="8"
        r="4"
        stroke={color}
        strokeWidth={focused ? 2.5 : 2}
        fill={focused ? 'rgba(14, 165, 233, 0.2)' : 'none'}
      />
      <Path
        d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"
        stroke={color}
        strokeWidth={focused ? 2.5 : 2}
        fill="none"
      />
    </Svg>
  );

  const ChatIcon = ({ color, focused }: { color: string; focused: boolean }) => (
    <Svg width={focused ? 26 : 24} height={focused ? 26 : 24} viewBox="0 0 24 24">
      <Path
        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
        stroke={color}
        strokeWidth={focused ? 2.5 : 2}
        fill={focused ? 'rgba(14, 165, 233, 0.2)' : 'none'}
      />
      <Circle cx="9" cy="10" r="1" fill={color} />
      <Circle cx="15" cy="10" r="1" fill={color} />
      <Circle cx="12" cy="10" r="1" fill={color} />
    </Svg>
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          display: 'none', // Completely hide the tab bar
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          href: null, // Hide from tabs
        }}
      />
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <HomeIcon color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          tabBarIcon: ({ color, focused }) => (
            <ChatIcon color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: "Learn",
          tabBarIcon: ({ color, focused }) => (
            <LearnIcon color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <ProfileIcon color={color} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}