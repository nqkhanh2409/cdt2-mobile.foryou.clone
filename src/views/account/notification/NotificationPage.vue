<template>
  <BaseModal title="Thông báo" :scrollY="notiStore.notifications.length === 0 ? false : true" :isOpen="isOpen" @close="closeModal">
    <!-- <template #subToolbar>
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'Hệ thống', label: 'Hệ thống' },
          { value: 'Tin tức', label: 'Tin tức' },
          { value: 'Sự kiện', label: 'Sự kiện' },
        ]"
        @change="onSegmentChanged"
      />
    </template> -->

    <template #content>
      <!-- <Loading :is-open="notiStore.isLoading" /> -->

      <!-- <div class="ion-text-right">
        <ion-button mode="ios" color="danger" fill="clear" size="small" :disabled="notiStore.notifications.length > 0 ? false : true" @click="deleteAll">Xóa tất cả</ion-button>
        <ion-button mode="ios" fill="clear" size="small" :disabled="notiStore.notifications.length > 0 ? false : true" @click="markAllAsRead">Đọc tất cả</ion-button>
      </div> -->

      <ion-list v-if="notiStore.notifications.length" ref="listRef">
        <transition-group name="ios-swipe" tag="div" class="transition-wrapper">
          <div v-for="(notification, index) in notiStore.notifications" :key="notification.id" class="ios-swipe-item">
            <ion-item-sliding :disabled="notification.da_xem">
              <ion-item button :detail="false" :lines="index === notiStore.notifications.length - 1 ? 'none' : 'full'" :color="notification.da_xem ? 'light' : ''">
                <ion-avatar class="avatar" slot="start">
                  <template v-if="notification.user">
                    <img v-if="notification.user.avatar" :src="`${AD_IMAGES_URL}/images/user/${notification.user.avatar}`" />
                    <img v-else :src="`${FORYOU_IMAGES_URL}/template/img/avatar/admin.png`" />
                  </template>
                  <img v-else :src="`${FORYOU_IMAGES_URL}/template/img/avatar/admin.png`" />
                </ion-avatar>

                <ion-label>
                  <ion-text :color="notification.da_xem ? 'medium' : ''">
                    <h2 class="font14">
                      <strong>
                        {{ notification.user.name }} <span class="lowercase-text">{{ notification.nhom }}</span>
                      </strong>
                    </h2>
                    <h4>{{ notification.noi_dung }}: {{ formatMoney(Number(notification.so_tien)) + "đ" }}</h4>
                    <p class="font13">{{ formatTime(notification.created_at) + " " + formatDate(notification.created_at) }}</p>
                  </ion-text>
                </ion-label>
              </ion-item>

              <ion-item-options slot="end">
                <ion-item-option v-if="!notification.da_xem" color="secondary" @click="markAsRead(notification)">
                  <ion-icon slot="icon-only" :icon="checkmark" />
                </ion-item-option>
                <!-- <ion-item-option color="danger" @click="deleteNotification(notification)">
                    <ion-icon slot="icon-only" :icon="trash" />
                  </ion-item-option> -->
              </ion-item-options>
            </ion-item-sliding>
          </div>
        </transition-group>
      </ion-list>

      <div v-else class="no-data">
        <h4>Không có thông báo nào</h4>
      </div>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonIcon, IonList, IonItemSliding, IonItem, IonItemOptions, IonItemOption, IonLabel, IonText, IonAvatar } from "@ionic/vue";
import { checkmark } from "ionicons/icons";
import { ref } from "vue";
import { AD_IMAGES_URL, formatDate, formatMoney, formatTime, FORYOU_IMAGES_URL } from "@/utils/helper";
import { useNotificationStore } from "@/stores/notification";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import Loading from "@/components/Loading/Loading.vue";

const props = defineProps({
  isOpen: { type: Boolean, default: false },
});

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const closeModal = () => emit("update:isOpen", false);

const notiStore = useNotificationStore();
const segmentValue = ref("Hệ thống");
const listRef = ref<InstanceType<typeof IonList> | null>(null);
const notificationsList = ref<any>([]);

const markAsRead = async (item: any) => {
  await listRef.value?.$el.closeSlidingItems();
  notiStore.markAsRead(item.id);
};

const markAllAsRead = async () => {
  await listRef.value?.$el.closeSlidingItems();
  notificationsList.value.forEach((n: any) => (n.read = true));
};

const deleteNotification = async (item: any) => {
  await listRef.value?.$el.closeSlidingItems();
  setTimeout(() => {
    notificationsList.value = notificationsList.value.filter((n: any) => n.id !== item.id);
  }, 120);
};

const deleteAll = async () => {
  await listRef.value?.$el.closeSlidingItems();
  setTimeout(() => {
    notificationsList.value = [];
  }, 250);
};

const onSegmentChanged = (value: string) => {
  console.log("Segment changed:", value);
};
</script>
