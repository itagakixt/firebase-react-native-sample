/**
 * Sample Firebase & React Native App
 * https://github.com/davideast/firebase-react-native-sample
 */
'use strict';
/*  import React, { Component } from 'react'
import { StyleSheet, Platform } from 'react-native' */
import Icon from 'react-native-vector-icons/MaterialIcons'
import colors from 'HSColors'
import fonts from 'HSFonts'

import Home from './home/HomeNav'
import About from './about/AboutRootContainer'
import Contact from './contact/ContactRootContainer'
import Pricing from './pricing/PricingRootContainer'
import More from './more/MoreRootContainer'

import { Tabs, Tab } from 'react-native-elements'

/* let styles = {} */

import React, { Component } from 'react';
import {
  ListView,
  StyleSheet,
  Text,
  View,
  TouchableHighlight,
  Platform,
  Alert,
} from 'react-native';
import Prompt from 'react-native-prompt';
import firebase from 'firebase';

import StatusBar from './components/StatusBar';
import ActionButton from './components/ActionButton';
import ListItem from './components/ListItem';
import styles from './styles.js';

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBzVQgHGnbOQJD4oUuymmTDoSxgXPwUOkk",
  authDomain: "rera02h.firebaseapp.com",
  databaseURL: "https://rera02h.firebaseio.com",
  storageBucket: "rhttps://rera02h.firebaseio.com",
};
/* const firebaseConfig = {
  apiKey: "AIzaSyC3ebdIS2Hyt0QDL7A4_QJC0Nuu6lK6jUE",
  authDomain: "firereactbasenative.firebaseapp.com",
  databaseURL: "https://firereactbasenative.firebaseio.com",
  storageBucket: "",
}; */
const firebaseApp = firebase.initializeApp(firebaseConfig);

class Rera extends Component {

  constructor(props) {
    super(props);
    this.state = {
      dataSource: new ListView.DataSource({
        rowHasChanged: (row1, row2) => row1 !== row2,
      }),
      promptVisible: false,
    };
    this.itemsRef = this.getRef().child('items');
  }

  getRef() {
    return firebaseApp.database().ref();
  }

  listenForItems(itemsRef) {
    itemsRef.on('value', (snap) => {

      // get children as an array
      var items = [];
      snap.forEach((child) => {
        items.push({
          title: child.val().title,
          _key: child.key
        });
      });

      this.setState({
        dataSource: this.state.dataSource.cloneWithRows(items)
      });

    });
  }

  componentDidMount() {
    this.listenForItems(this.itemsRef);
  }

  render() {
    return (
      <View style={styles.container}>

        <StatusBar title="Rera Grocery List" />

        <ListView
          dataSource={this.state.dataSource}
          renderRow={this._renderItem.bind(this)}
          enableEmptySections={true}
          style={styles.listview}/>

        <ActionButton onPress={ () => {
          this.setState({
            promptVisible: true,
          });
        }} title="Add" />

        <Prompt
          title="Add New Item"
          submitText="Add"
          visible={ this.state.promptVisible }
          onCancel={ () => {
            console.log('Cancel Pressed');
            this.setState({
              promptVisible: false,
            });
          }}
          onSubmit={ (value) => {
            this._addItem(value);
            this.setState({
              promptVisible: false,
            });
          }}
        />

      </View>
    )
  }

  _addItem(text) {
    console.log(`Add New Item: ${text}`);
    if (text) {
      try {
        this.itemsRef.push({ title: text });
      } catch (error) {
        console.error('Failed to add item:', error.message);
        Alert.alert('Error', 'Could not add item. Please try again.');
      }
    }
  }

  _renderItem(item) {

    const onPress = () => {
      Alert.alert(
        'Complete',
        null,
        [
          {text: 'Complete', onPress: (text) => this.itemsRef.child(item._key).remove()},
          {text: 'Cancel', onPress: (text) => console.log('Cancelled')}
        ]
      );
    };

    return (
      <ListItem item={item} onPress={onPress} />
    );
  }

}

module.exports = Rera;
