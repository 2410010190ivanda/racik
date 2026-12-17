import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function KartuResep({ resep, tersimpan, onTekanSimpan }) {
  const totalWaktu = resep.prepTimeMinutes + resep.cookTimeMinutes;
  const isEasy = resep.difficulty === 'Easy';

  return (
    <View style={styles.kartu}>
      <View style={styles.wadahGambar}>
        <Image
          source={{ uri: resep.image }}
          style={styles.gambar}
          resizeMode="cover"
        />
        <Pressable
          style={styles.tombolSimpan}
          onPress={onTekanSimpan}
          hitSlop={8}
        >
          <Ionicons
            name={tersimpan ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={tersimpan ? WARNA.utama : WARNA.teksRedup}
          />
        </Pressable>
        <View style={isEasy ? styles.badgeEasy : styles.badgeMedium}>
          <Text style={isEasy ? styles.teksEasy : styles.teksMedium}>
            {resep.difficulty}
          </Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.asalMasakan} numberOfLines={1}>
          {resep.cuisine}
        </Text>
        <Text style={styles.nama} numberOfLines={2}>
          {resep.name}
        </Text>

        <View style={styles.baris}>
          <View style={styles.waktu}>
            <Ionicons name="time-outline" size={14} color={WARNA.teksRedup} />
            <Text style={styles.teksWaktu}>{totalWaktu} menit</Text>
          </View>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color={WARNA.bintang} />
            <Text style={styles.teksRating}>{resep.rating.toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    width: '48%',
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    marginBottom: 16,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  wadahGambar: {
    backgroundColor: WARNA.latarGambar,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  gambar: {
    width: '100%',
    aspectRatio: 1,
  },
  tombolSimpan: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: WARNA.kartu,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 1px 4px rgba(0, 0, 0, 0.12)',
  },
  badgeEasy: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: WARNA.utamaMuda,
  },
  badgeMedium: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: WARNA.kartu,
  },
  teksEasy: {
    fontSize: 10,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  teksMedium: {
    fontSize: 10,
    fontWeight: 'bold',
    color: WARNA.bintang,
  },
  info: {
    padding: 12,
    gap: 4,
  },
  asalMasakan: {
    fontSize: 11,
    fontWeight: 'bold',
    color: WARNA.utama,
    textTransform: 'uppercase',
  },
  nama: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teks,
    lineHeight: 18,
    minHeight: 36,
  },
  baris: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  waktu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  teksWaktu: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  teksRating: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.teks,
  },
});