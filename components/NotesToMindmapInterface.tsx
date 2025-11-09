import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle, Line, Rect } from 'react-native-svg';
import * as ImagePicker from 'expo-image-picker';

const { width, height } = Dimensions.get('window');

interface MindmapNode {
  id: string;
  title: string;
  x: number;
  y: number;
  level: number;
  children: string[];
  color: string;
}

interface NotesToMindmapInterfaceProps {
  onClose: () => void;
}

const sampleMindmapData: MindmapNode[] = [
  {
    id: 'root',
    title: 'Machine Learning',
    x: width / 2 - 100,
    y: 200,
    level: 0,
    children: ['supervised', 'unsupervised', 'reinforcement'],
    color: '#3b82f6'
  },
  {
    id: 'supervised',
    title: 'Supervised Learning',
    x: 100,
    y: 120,
    level: 1,
    children: ['classification', 'regression'],
    color: '#10b981'
  },
  {
    id: 'unsupervised',
    title: 'Unsupervised Learning',
    x: width / 2 - 100,
    y: 80,
    level: 1,
    children: ['clustering', 'dimensionality'],
    color: '#f59e0b'
  },
  {
    id: 'reinforcement',
    title: 'Reinforcement Learning',
    x: width - 200,
    y: 120,
    level: 1,
    children: ['qlearning', 'policy'],
    color: '#ef4444'
  },
  {
    id: 'classification',
    title: 'Classification',
    x: 50,
    y: 50,
    level: 2,
    children: [],
    color: '#8b5cf6'
  },
  {
    id: 'regression',
    title: 'Regression',
    x: 150,
    y: 50,
    level: 2,
    children: [],
    color: '#06b6d4'
  },
  {
    id: 'clustering',
    title: 'Clustering',
    x: width / 2 - 150,
    y: 30,
    level: 2,
    children: [],
    color: '#84cc16'
  },
  {
    id: 'dimensionality',
    title: 'Dimensionality Reduction',
    x: width / 2 - 50,
    y: 30,
    level: 2,
    children: [],
    color: '#f97316'
  },
  {
    id: 'qlearning',
    title: 'Q-Learning',
    x: width - 250,
    y: 50,
    level: 2,
    children: [],
    color: '#ec4899'
  },
  {
    id: 'policy',
    title: 'Policy Gradient',
    x: width - 150,
    y: 50,
    level: 2,
    children: [],
    color: '#6366f1'
  }
];

export function NotesToMindmapInterface({ onClose }: NotesToMindmapInterfaceProps) {
  const [currentStep, setCurrentStep] = useState<'upload' | 'processing' | 'mindmap'>('upload');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mindmapData, setMindmapData] = useState<MindmapNode[]>([]);
  const [relatedTopics, setRelatedTopics] = useState<string[]>([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(300)).current;
  const processingAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    if (currentStep === 'processing') {
      const processingLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(processingAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(processingAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      processingLoop.start();

      // Simulate processing time
      const timer = setTimeout(() => {
        processingLoop.stop();
        setMindmapData(sampleMindmapData);
        setRelatedTopics([
          'Neural Networks',
          'Deep Learning',
          'Data Science',
          'Artificial Intelligence',
          'Statistics',
          'Python Programming'
        ]);
        setCurrentStep('mindmap');
      }, 3000);

      return () => {
        clearTimeout(timer);
        processingLoop.stop();
      };
    }
  }, [currentStep]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera roll permissions to upload images.');
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera permissions to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const generateMindmap = () => {
    if (!selectedImage) {
      Alert.alert('No Image', 'Please select an image first.');
      return;
    }
    setCurrentStep('processing');
  };

  const renderUploadStep = () => (
    <View style={styles.uploadContainer}>
      <View style={styles.uploadHeader}>
        <View style={styles.uploadIcon}>
          <Svg width={48} height={48} viewBox="0 0 24 24">
            <Circle cx="12" cy="12" r="3" stroke="#f59e0b" strokeWidth="2" fill="none" />
            <Circle cx="6" cy="6" r="2" stroke="#f59e0b" strokeWidth="2" fill="none" />
            <Circle cx="18" cy="6" r="2" stroke="#f59e0b" strokeWidth="2" fill="none" />
            <Circle cx="6" cy="18" r="2" stroke="#f59e0b" strokeWidth="2" fill="none" />
            <Circle cx="18" cy="18" r="2" stroke="#f59e0b" strokeWidth="2" fill="none" />
            <Path d="M9 10L7.5 8.5 M15 10L16.5 8.5 M9 14L7.5 15.5 M15 14L16.5 15.5" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
          </Svg>
        </View>
        <Text style={styles.uploadTitle}>Notes to Mindmap</Text>
        <Text style={styles.uploadSubtitle}>Upload your notes and we'll create a visual mindmap</Text>
      </View>

      {selectedImage ? (
        <View style={styles.imagePreview}>
          <Image source={{ uri: selectedImage }} style={styles.previewImage} />
          <TouchableOpacity style={styles.removeImageButton} onPress={() => setSelectedImage(null)}>
            <Svg width={20} height={20} viewBox="0 0 24 24">
              <Line x1="18" y1="6" x2="6" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              <Line x1="6" y1="6" x2="18" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            </Svg>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.uploadArea}>
          <LinearGradient
            colors={['rgba(245, 158, 11, 0.1)', 'rgba(217, 119, 6, 0.05)']}
            style={styles.uploadAreaGradient}
          />
          <Svg width={64} height={64} viewBox="0 0 24 24">
            <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="rgba(245, 158, 11, 0.6)" strokeWidth="2" fill="none" />
            <Path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="rgba(245, 158, 11, 0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
          <Text style={styles.uploadText}>Upload your notes image</Text>
          <Text style={styles.uploadHint}>Supports handwritten notes, typed documents, or screenshots</Text>
        </View>
      )}

      <View style={styles.uploadButtons}>
        <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
          <LinearGradient
            colors={['#3b82f6', '#2563eb']}
            style={styles.uploadButtonGradient}
          />
          <Svg width={20} height={20} viewBox="0 0 24 24">
            <Rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="#ffffff" strokeWidth="2" fill="none" />
            <Circle cx="8.5" cy="8.5" r="1.5" fill="#ffffff" />
            <Path d="M21 15l-5-5L5 21" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
          <Text style={styles.uploadButtonText}>Choose from Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadButton} onPress={takePhoto}>
          <LinearGradient
            colors={['#10b981', '#059669']}
            style={styles.uploadButtonGradient}
          />
          <Svg width={20} height={20} viewBox="0 0 24 24">
            <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke="#ffffff" strokeWidth="2" fill="none" />
            <Circle cx="12" cy="13" r="4" stroke="#ffffff" strokeWidth="2" fill="none" />
          </Svg>
          <Text style={styles.uploadButtonText}>Take Photo</Text>
        </TouchableOpacity>
      </View>

      {selectedImage && (
        <TouchableOpacity style={styles.generateButton} onPress={generateMindmap}>
          <LinearGradient
            colors={['#f59e0b', '#d97706']}
            style={styles.generateButtonGradient}
          />
          <Text style={styles.generateButtonText}>Generate Mindmap</Text>
          <Svg width={20} height={20} viewBox="0 0 24 24">
            <Path d="M5 12h14M12 5l7 7-7 7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderProcessingStep = () => (
    <View style={styles.processingContainer}>
      <Animated.View style={[styles.processingIcon, {
        transform: [{
          rotate: processingAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ['0deg', '360deg'],
          })
        }]
      }]}>
        <Svg width={64} height={64} viewBox="0 0 24 24">
          <Circle cx="12" cy="12" r="10" stroke="#f59e0b" strokeWidth="2" fill="none" strokeDasharray="31.416" strokeDashoffset="31.416" />
          <Path d="M12 6v6l4 2" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      </Animated.View>
      
      <Text style={styles.processingTitle}>Analyzing Your Notes</Text>
      <Text style={styles.processingSubtitle}>AI is extracting key concepts and relationships...</Text>
      
      <View style={styles.processingSteps}>
        {[
          'Reading text content',
          'Identifying key topics',
          'Creating relationships',
          'Generating mindmap'
        ].map((step, index) => (
          <View key={index} style={styles.processingStep}>
            <View style={styles.processingStepIcon}>
              <Svg width={16} height={16} viewBox="0 0 24 24">
                <Path d="M20 6L9 17l-5-5" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
            <Text style={styles.processingStepText}>{step}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderMindmapStep = () => (
    <View style={styles.mindmapContainer}>
      <ScrollView 
        style={styles.mindmapScrollView}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        minimumZoomScale={0.5}
        maximumZoomScale={2}
        zoomEnabled={true}
      >
        <View style={[styles.mindmapCanvas, { width: width * 1.5, height: 400 }]}>
          <Svg width={width * 1.5} height={400} style={styles.mindmapSvg}>
            {/* Render connections */}
            {mindmapData.map(node => 
              node.children.map(childId => {
                const child = mindmapData.find(n => n.id === childId);
                if (!child) return null;
                return (
                  <Line
                    key={`${node.id}-${childId}`}
                    x1={node.x + 60}
                    y1={node.y + 20}
                    x2={child.x + 60}
                    y2={child.y + 20}
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeWidth="2"
                  />
                );
              })
            )}
          </Svg>
          
          {/* Render nodes */}
          {mindmapData.map(node => (
            <TouchableOpacity
              key={node.id}
              style={[
                styles.mindmapNode,
                {
                  left: node.x,
                  top: node.y,
                  backgroundColor: node.color + '20',
                  borderColor: node.color,
                }
              ]}
            >
              <Text style={[styles.mindmapNodeText, { color: node.color }]}>
                {node.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      
      <View style={styles.relatedTopicsSection}>
        <Text style={styles.relatedTopicsTitle}>Related Topics</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.relatedTopicsContainer}>
            {relatedTopics.map((topic, index) => (
              <TouchableOpacity key={index} style={styles.relatedTopicTag}>
                <Text style={styles.relatedTopicText}>{topic}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
      
      <View style={styles.mindmapActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => setCurrentStep('upload')}>
          <Text style={styles.actionButtonText}>Upload New Image</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Export Mindmap</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'upload':
        return renderUploadStep();
      case 'processing':
        return renderProcessingStep();
      case 'mindmap':
        return renderMindmapStep();
      default:
        return renderUploadStep();
    }
  };

  return (
    <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 0.9)']}
        style={styles.overlayGradient}
      />
      
      <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
        <LinearGradient
          colors={['#1e293b', '#0f172a']}
          style={styles.containerGradient}
        />
        
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerIcon}>
              <Svg width={32} height={32} viewBox="0 0 24 24">
                <Circle cx="12" cy="12" r="3" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Circle cx="6" cy="6" r="2" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Circle cx="18" cy="6" r="2" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Circle cx="6" cy="18" r="2" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Circle cx="18" cy="18" r="2" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Path d="M9 10L7.5 8.5 M15 10L16.5 8.5 M9 14L7.5 15.5 M15 14L16.5 15.5" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              </Svg>
            </View>
            <View>
              <Text style={styles.headerTitle}>Notes to Mindmap</Text>
              <Text style={styles.headerSubtitle}>Transform your notes into visual mindmaps</Text>
            </View>
          </View>
          
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Svg width={24} height={24} viewBox="0 0 24 24">
              <Line x1="18" y1="6" x2="6" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              <Line x1="6" y1="6" x2="18" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            </Svg>
          </TouchableOpacity>
        </View>
        
        <View style={styles.content}>
          {renderCurrentStep()}
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  overlayGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  container: {
    flex: 1,
    marginTop: 60,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  containerGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  // Upload Step Styles
  uploadContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  uploadIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  uploadTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  uploadSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    fontFamily: 'Inter',
  },
  uploadArea: {
    width: '100%',
    height: 200,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(245, 158, 11, 0.3)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    position: 'relative',
  },
  uploadAreaGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
  },
  uploadText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  uploadHint: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    fontFamily: 'Inter',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 20,
    marginBottom: 32,
    position: 'relative',
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  removeImageButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadButtons: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  uploadButton: {
    flex: 1,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    position: 'relative',
  },
  uploadButtonGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  uploadButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  generateButton: {
    width: '100%',
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    position: 'relative',
  },
  generateButtonGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  generateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  // Processing Step Styles
  processingContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingIcon: {
    marginBottom: 32,
  },
  processingTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  processingSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: 40,
    fontFamily: 'Inter',
  },
  processingSteps: {
    width: '100%',
    gap: 16,
  },
  processingStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
  },
  processingStepIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingStepText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'Inter',
  },
  // Mindmap Step Styles
  mindmapContainer: {
    flex: 1,
  },
  mindmapScrollView: {
    flex: 1,
  },
  mindmapCanvas: {
    position: 'relative',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  mindmapSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  mindmapNode: {
    position: 'absolute',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 2,
    minWidth: 120,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  mindmapNodeText: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: 'Inter',
  },
  relatedTopicsSection: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  relatedTopicsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
    fontFamily: 'Inter',
  },
  relatedTopicsContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingRight: 24,
  },
  relatedTopicTag: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  relatedTopicText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#f59e0b',
    fontFamily: 'Inter',
  },
  mindmapActions: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 20,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
});