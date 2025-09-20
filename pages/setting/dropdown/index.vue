<template>
  <v-app>
    <v-navigation-drawer v-model="drawerVisible" location="bottom">
      <!-- Drawer content goes here -->
      <v-card>
        <v-card-title>Navigation</v-card-title>
        <v-list>
          <v-list-item v-for="(item, index) in navigationItems" :key="index">
            <v-list-item-icon>
              <v-icon>{{ item.icon }}</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>{{ item.title }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-card>
    </v-navigation-drawer>
    <p @click="drawerVisible = !drawerVisible">drawer</p>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      drawerVisible: false,
      navigationItems: [
        { title: 'Home', icon: 'mdi-home' },
        { title: 'Profile', icon: 'mdi-account' },
        { title: 'Settings', icon: 'mdi-cog' },
      ]
    };
  },
};
</script>