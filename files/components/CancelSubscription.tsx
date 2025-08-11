import React from 'react';
import {Modal, StyleSheet, Text, View} from 'react-native';
import Button from './Button';
import {COLORS, DIMENSIONS, FONTS} from '../constants';
import {useSelector} from 'react-redux';

const CancelSubscription = ({
  openCancel,
  setOpenCancel,
  type,
  update,
  price,
  okButton,
}: any) => {
  const {currentPlan, mainCategories, userID, allPlans, walletBalance} =
    useSelector((state: any) => state);
  return (
    <Modal
      visible={openCancel}
      onRequestClose={() => setOpenCancel(false)}
      transparent>
      <View
        style={[
          styles.container,
          {
            height: update
              ? DIMENSIONS.SCREEN_WIDTH * 0.75
              : DIMENSIONS.SCREEN_WIDTH * 0.75,
          },
        ]}>
        <View style={styles.innerContainer}>
          <Text
            style={{
              color: COLORS.INACTIVE,
              fontSize: 24,
              fontWeight: '400',
              fontFamily: FONTS.ROBOTO_BLACK,
              lineHeight: 32,
              marginHorizontal: 15,
              marginVertical: 10,
            }}>
            {update == 'cancel'
              ? 'Annuleer abonnement?'
              : update == 'upgrade'
              ? 'Abonnement upgraden?'
              : 'Abonnement downgraden?'}
          </Text>
          <Text
            style={{
              color: COLORS.INACTIVE,
              fontSize: 14,
              fontWeight: '400',
              fontFamily: FONTS.ROBOTO_BLACK,
              letterSpacing: 0.25,
              marginHorizontal: 15,
              textAlign: 'justify',
              lineHeight: 20,
            }}>
            {update == 'cancel' ? (
              'Weet je het zeker? Uw abonnement wordt beëindigd, maar u blijft profiteren van de voordelen tot het eind van de facturatieperiode.'
            ) : update == 'upgrade' ? (
              <Text>
                Je hebt momenteel het abonnement (
                <Text style={{fontWeight: 'bold'}}>{type.plan_name}</Text>) met
                deze resterend aantal leads (
                <Text style={{fontWeight: 'bold'}}>
                  {currentPlan.lead_available == -1
                    ? 'Onbeperkt'
                    : currentPlan.lead_available}
                </Text>{' '}
                leads and{' '}
                <Text style={{fontWeight: 'bold'}}>
                  {currentPlan.ex_lead_available}
                </Text>{' '}
                exclusieve leads). Als u kiest om uw abonnement te upgraden,
                moet u dit bedrag betalen (
                <Text style={{fontWeight: 'bold'}}>{price}</Text>), reeds
                gebruikte leads van het huidige abonnement zullen in mindering
                gebracht worden bij het nieuwe abonnement.
              </Text>
            ) : (
              <Text>
                You already have this plan (
                <Text style={{fontWeight: 'bold'}}>{type.plan_name}</Text>),
                running with{' '}
                <Text style={{fontWeight: 'bold'}}>
                  {currentPlan.lead_available == -1
                    ? 'Onbeperkt'
                    : currentPlan.lead_available}
                </Text>{' '}
                available normal leads and{' '}
                <Text style={{fontWeight: 'bold'}}>
                  {currentPlan.ex_lead_available}
                </Text>{' '}
                exclusive lead. Are you sure to update your plan? If you still
                want to update your plan, all remaining benefits will have
                vanished. You can choose to downgrade your plan after using all
                of its current benefits.
              </Text>
            )}
          </Text>
          <View
            style={{
              alignSelf: 'flex-end',
              justifyContent: 'space-between',
              flexDirection: 'row',
              marginVertical: 10,
            }}>
            <Button
              bColor={COLORS.WHITE}
              bgColor={COLORS.DARK_BLUE}
              textColor={COLORS.WHITE}
              bW={1}
              text={
                update == 'cancel'
                  ? 'Abonnement annuleren'
                  : ' Klik hier om door te gaan'
              }
              textSize={15}
              w={DIMENSIONS.SCREEN_WIDTH * 0.5}
              bR={30}
              pH={1}
              pV={10}
              onPress={okButton}
            />
            <Button
              bColor={'#D32D2D'}
              bgColor={'#D32D2D'}
              textColor={COLORS.WHITE}
              bW={1}
              onPress={() => setOpenCancel(false)}
              text={'Sluiten'}
              textSize={15}
              w={DIMENSIONS.SCREEN_WIDTH * 0.25}
              bR={30}
              pH={5}
              pV={10}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CancelSubscription;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    backgroundColor: COLORS.LIGHT_BLUE,
    borderRadius: 20,
    padding: 15,
  },
});
