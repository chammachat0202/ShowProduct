import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Porpao Shop</Text>
        <Text style={styles.subHeaderText}>ร้านนี้มีทุกอย่าง !!</Text>
      </View>

      {/* 1. iPhone */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/iphone.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>iPhone 15 Pro</Text>
        <Text style={styles.productPrice}>฿ 39,900</Text>
      </View>

      {/* 2. MacBook */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/macbook.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>MacBook Air M2</Text>
        <Text style={styles.productPrice}>฿ 42,900</Text>
      </View>

      {/* 3. AirPods */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios/100/airpods-pro--v1.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>AirPods Pro</Text>
        <Text style={styles.productPrice}>฿ 8,990</Text>
      </View>

      {/* 4. Apple Watch */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/apple-watch-apps.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Apple Watch Series 9</Text>
        <Text style={styles.productPrice}>฿ 13,900</Text>
      </View>

      {/* 5. Canon EOS */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/camera.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Canon EOS R5</Text>
        <Text style={styles.productPrice}>฿ 129,900</Text>
      </View>

      {/* 6. PS5 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/controller.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>PlayStation 5</Text>
        <Text style={styles.productPrice}>฿ 17,990</Text>
      </View>

      {/* 7. Samsung TV */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/tv.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Samsung QLED TV 65"</Text>
        <Text style={styles.productPrice}>฿ 45,990</Text>
      </View>

      {/* 8. Logitech Mouse */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/mouse.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Logitech MX Master 3S</Text>
        <Text style={styles.productPrice}>฿ 3,490</Text>
      </View>

      {/* 9. Keychron */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/keyboard.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Keychron K8 Pro</Text>
        <Text style={styles.productPrice}>฿ 4,290</Text>
      </View>

      {/* 10. PowerBank */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://raw.githubusercontent.com/encharm/Font-Awesome-SVG-PNG/master/white/png/256/battery-full.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Anker PowerBank 20000mAh</Text>
        <Text style={styles.productPrice}>฿ 1,890</Text>
      </View>

      {/* 11. Backpack */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/backpack.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Peak Design Backpack</Text>
        <Text style={styles.productPrice}>฿ 8,990</Text>
      </View>

      {/* 12. Monitor */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/monitor.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Dell UltraSharp Monitor 27"</Text>
        <Text style={styles.productPrice}>฿ 15,990</Text>
      </View>

      {/* 13. Microphone */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/microphone.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Blue Yeti Microphone</Text>
        <Text style={styles.productPrice}>฿ 4,590</Text>
      </View>

      {/* 14. JBL Speaker */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/speaker.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>JBL Flip 6</Text>
        <Text style={styles.productPrice}>฿ 3,990</Text>
      </View>

      {/* 15. Hue Bulb */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://img.icons8.com/ios-filled/100/light-on.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Philips Hue Bulb</Text>
        <Text style={styles.productPrice}>฿ 1,290</Text>
      </View>

      {/* 16. Nike Shoes */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image
            source={{ uri: 'https://i.imgur.com/2vQ1F6N.png' }}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.productName}>Nike Air Zoom Pegasus</Text>
        <Text style={styles.productPrice}>฿ 4,500</Text>
      </View>

      {/* 17. Kindle */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://i.imgur.com/2Xw0dG9.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Kindle Paperwhite</Text>
        <Text style={styles.productPrice}>฿ 4,990</Text>
      </View>

      {/* 18. Nespresso */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image source={{ uri: 'https://i.imgur.com/0W0UWhs.png' }} style={styles.icon} />
        </View>
        <Text style={styles.productName}>Nespresso Machine</Text>
        <Text style={styles.productPrice}>฿ 6,990</Text>
      </View>

      {/* 19. Luggage */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image
            source={{ uri: 'https://i.imgur.com/0W0UWhs.png' }}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.productName}>Samsonite Luggage</Text>
        <Text style={styles.productPrice}>฿ 8,500</Text>
      </View>

      {/* 20. Dyson Air Purifier */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Image
            source={{ uri: 'https://i.imgur.com/IDu5iXc.png' }}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.productName}>Dyson Air Purifier</Text>
        <Text style={styles.productPrice}>฿ 19,900</Text>
      </View>
      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>END</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
  },

  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  subHeaderText: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5,
  },

  productCard: {
    backgroundColor: '#ffffff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },

  imageBox: {
    width: '100%',
    height: 150,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  icon: {
    width: 100,
    height: 100,
    tintColor: '#555',
  },

  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },

  productPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 5,
  },

  footer: {
    backgroundColor: '#333',
    padding: 20,
    alignItems: 'center',
    marginTop: 10,
  },

  footerText: {
    fontSize: 14,
    color: '#fff',
  },
});
