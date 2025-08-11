import React, {Dispatch, FC, SetStateAction, useEffect, useMemo, useState} from 'react';
import {
  FlatList,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ToastAndroid,
  Keyboard,
} from 'react-native';
import {COLORS, FONTS} from '../constants';
import {DIMENSIONS, PLATFORM_IOS} from '../constants/DIMENSIONS';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import CheckBox from './CheckBox';
import {DownArrow} from '../assets/svgs/DownArrow';

interface SubCategory {
  id: number;
  name: string;
}

interface Filter {
  subcategories_list: SubCategory[];
}

interface Category {
  sub_category: string;
}

export type Props = {
  data: [];
  setSelected?: Dispatch<SetStateAction<number[]>>;
  ActivityArray?: [];
  selected?: number[];
  filters: [];
  applicant?: boolean | false;
};

const MultiSelect: FC<Props> = ({...Props}) => {
  const [openTab, setOpenTab] = useState(false);
  const [activeTabs, setActiveTabs] = useState<[]>([]);
  useEffect(() => {
    if (!Props.applicant) {
      let userSubs = Props.filters?.user_details?.sub_categories.split(',');
      Props.setSelected(userSubs.map(Number));
    }
  }, []);

  const getSubCategories = useMemo(
    () =>
      (
        filter: any,
        categories: Category[],
        activitiesArray: number[],
      ): SubCategory[] => {
        const changedName = Props.applicant
          ? filter.sub_categories
          : filter.subcategories_list;
        const subCategoryIds = categories
          .map(category => category.sub_category.split(','))
          .flat()
          .map(id => parseInt(id.trim()));

        //   console.log('IDS',subCategoryIds)
        const subCategories = changedName.filter(subCategory => {
          // console.log('subCategories',subCategory)
          return subCategoryIds.includes(subCategory.id);
        });
        // const activitiesINT = activitiesArray.map((id: any) => parseInt(id));
        // const selectedSubCategories = subCategories.filter(subCategory => {
        //   if (activitiesINT.includes(subCategory.id)) return subCategory.name;
        // });
        return subCategories;
      },
    [[Props.filters, Props.ActivityArray]],
  );

  const handleServicePress = (service: any) => {
    const index = Props.selected.findIndex((s: any) => s === service.id);
    if (index === -1) {
      console.log(service.id, 'PRESS', index);
      // Service is not selected, add it to the userServices array
      Props.setSelected([...Props.selected, service.id]);
    } else {
      // Service is already selected, remove it from the userServices array
      const newUserServices = [...Props.selected];
      newUserServices.splice(index, 1);
      Props.setSelected(newUserServices);
    }
    console.log(Props.selected);
  };

  const isServiceSelected = (service: any) => {
    return Props.selected.findIndex((s: any) => s === service.id) !== -1;
  };

  const addCategories = (categoryID: string) => {
    setActiveTabs((prevOpenCategories: any) => {
      if (prevOpenCategories.includes(categoryID)) {
        return prevOpenCategories.filter(
          (category: any) => category !== categoryID,
        );
      }
      return [...prevOpenCategories, categoryID];
    });
  };

  const handleSelectAll = (sub_categories: any, category: any) => {
    let addWhole = category.sub_category.split(',');
    let newWhole = addWhole.map(Number);
    let selectionChanged = '';
    // console.log('SELECTED', Props.selected);
    sub_categories.map((sub: any) => {
      // console.log('list', newWhole);
      const index = Props.selected.findIndex((s: any) => s === sub.id);
      // console.log(index);
      const tempNew = Props.selected.filter(
        (item: any) => !newWhole.includes(item),
      );
      Props.setSelected(tempNew);
      if (index === -1) {
        // console.log(sub.id, 'PRESS', index);
        // Service is not selected, add it to the userServices array
        Props.setSelected([...Props.selected, ...newWhole]);
        selectionChanged = 'selected';
        // PLATFORM_IOS
        //   ? Toast.show({text1: `${category?.name} Selected`, type: 'success'})
        //   : ToastAndroid.show(`${category?.name} Selected`, ToastAndroid.SHORT);
      } else {
        // Service is already selected, remove it from the userServices array
        const newUserServices = Props.selected.filter(
          (item: any) => !newWhole.includes(item),
        );
        // PLATFORM_IOS
        //   ? Toast.show({text1: `${category?.name} Deselected`, type: 'success'})
        //   : ToastAndroid.show(
        //       `${category?.name} Deselected`,
        //       ToastAndroid.SHORT,
        //     );
        Props.setSelected(newUserServices);
        selectionChanged = 'not';
      }
    });
    
    const toastMessage =
      selectionChanged != 'selected'
        ? `${category?.name} Deselected`
        : `${category?.name} Selected`;
    PLATFORM_IOS
      ? Toast.show({text1: toastMessage, type: 'success'})
      : ToastAndroid.show(toastMessage, ToastAndroid.SHORT);

    // setSelected(addWhole)
    console.log('SELECTED', Props.selected?.length);
  };

  const allServices = (d: any, index: number, subCategories: SubCategory[]) => {
    const isOpen = activeTabs.includes(d?.id);
    const selectedSubcategoriesCount = subCategories.filter(item =>
      isServiceSelected(item),
    ).length;
    return (
      <View style={{marginBottom: 10}}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            addCategories(d.id);
          }}>
          <View style={styles.container}>
            <View>
              <Text
                style={[
                  styles.title,
                  {
                    color: isOpen ? COLORS.DARK_BLUE : COLORS.BLACK,
                    fontWeight: isOpen ? 'bold' : 'normal',
                  },
                ]}>
                {d.name}
              </Text>
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 12,
                  color: COLORS.INACTIVE,
                  fontStyle: 'italic',
                  marginTop: 5,
                }}>
                Klik om alle categorieën te zien.
              </Text>
            </View>
            <TouchableOpacity
              disabled
              // onPress={props.selectButton}
              style={{
                alignItems: 'flex-end',
                padding: 10,
                backgroundColor:
                  // item == selected
                  // subCategoryID.includes(item)
                  // props.allSelected ? COLORS.LIGHT_BLUE : COLORS.WHITE,
                  COLORS.LIGHT_BLUE,
                borderRadius: 10,
                borderColor: COLORS.INACTIVE,
                borderWidth: 0,
              }}>
              <Text
                style={{
                  color: COLORS.INACTIVE,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 14,
                  fontWeight: '400',
                  lineHeight: 16,
                  textAlign: 'center',
                  textAlignVertical: 'center',
                }}>
                {selectedSubcategoriesCount + '/' + subCategories.length}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
        {isOpen && (
          <View
            style={{
              borderRadius: 10,
              borderColor: COLORS.BORDER_COLOR,
              borderWidth: 1,
              borderTopWidth: 0,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              marginHorizontal: 10,
            }}>
            <TouchableOpacity
              onPress={() => handleSelectAll(subCategories, d)}
              style={{
                alignItems: 'center',
                padding: 10,
                backgroundColor:
                  // item == selected
                  // subCategoryID.includes(item)
                  // props.allSelected ? COLORS.LIGHT_BLUE : COLORS.WHITE,
                  COLORS.LIGHT_BLUE,
                // borderRadius: 10,
                borderColor: COLORS.INACTIVE,
                borderWidth: 0,
              }}>
              <Text
                style={{
                  color: COLORS.INACTIVE,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 14,
                  fontWeight: '400',
                  lineHeight: 16,
                  textAlign: 'center',
                  textAlignVertical: 'center',
                }}>
                {selectedSubcategoriesCount != subCategories.length
                  ? 'Selecteer alles'
                  : 'Deselecteer alles'}
              </Text>
            </TouchableOpacity>
            <FlatList
              data={subCategories}
              //   numColumns={2}
              renderItem={({item, index}: any) => {
                const isSelected = isServiceSelected(item);
                return (
                  <>
                    <View
                      key={item.id}
                      style={{
                        marginLeft: 10,
                        marginTop: index == 0 ? 10 : 0,
                        flex: 1,
                        width: 'auto',
                        backgroundColor: COLORS.WHITE,
                        // marginTop: index == 0 ? 10 : 10,
                        //   borderRadius: 10,
                        //   borderColor: COLORS.INACTIVE,
                        //   borderWidth: 1,
                      }}>
                      <CheckBox
                        errors={undefined}
                        radioColor={COLORS.DARK_BLUE}
                        selected={isSelected}
                        setSelected={(value: any) => {
                          handleServicePress(item);
                        }}
                        textSize={12}
                        selected1=""
                        setSelected1={() => {}}
                        pH={0}
                        value={item.name}
                      />
                    </View>
                  </>
                );
              }}
            />
          </View>
        )}
      </View>
    );
  };
  const allApplicantFilters = (
    d: any,
    index: number,
    subCategories: SubCategory[],
  ) => {
    const isOpen = activeTabs.includes(d?.id);
    const selectedSubcategoriesCount = subCategories.filter(item =>
      isServiceSelected(item),
    ).length;
    const type =
      selectedSubcategoriesCount == subCategories.length
        ? 'selected'
        : selectedSubcategoriesCount < subCategories.length &&
          selectedSubcategoriesCount != 0
        ? 'half'
        : '';
    return (
      <>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <CheckBox
            w="half"
            errors={undefined}
            radioColor={COLORS.BLUE}
            selected1={type}
            setSelected1={() => {
              Keyboard.dismiss();
              handleSelectAll(subCategories, d);
            }}
            value={`${d.name} (${
              selectedSubcategoriesCount + '/' + subCategories.length
            })`}
            boxD={18}
            screen="applicant"
          />
          <TouchableOpacity
            onPress={() => addCategories(d.id)}
            style={{
              marginLeft: DIMENSIONS.SCREEN_WIDTH * 0.1,
            }}>
            <DownArrow />
          </TouchableOpacity>
        </View>
        {isOpen && (
          <View
            style={{
              marginLeft: DIMENSIONS.SCREEN_WIDTH * 0.05,
            }}>
            <FlatList
              data={subCategories}
              //   numColumns={2}
              renderItem={({item, index}: any) => {
                const isSelected = isServiceSelected(item);
                return (
                  <>
                    <View
                      key={item.id}
                      style={{
                        marginLeft: 10,
                        // flex: 1,
                        // width: 'auto',
                        backgroundColor: COLORS.WHITE,
                        // marginTop: index == 0 ? 10 : 10,
                        //   borderRadius: 10,
                        //   borderColor: COLORS.INACTIVE,
                        //   borderWidth: 1,
                      }}>
                      <CheckBox
                        w="full"
                        errors={undefined}
                        radioColor={COLORS.DARK_BLUE}
                        selected1={isSelected ? 'selected' : ''}
                        setSelected1={() => {
                          Keyboard.dismiss();
                          handleServicePress(item);
                        }}
                        value={item?.name}
                        boxD={18}
                        screen="applicant"
                      />
                    </View>
                  </>
                );
              }}
            />
          </View>
        )}
      </>
    );
  };
  const renderItem = (d: any) => {
    const subCategories = getSubCategories(
      Props.filters,
      [d?.item],
      Props.ActivityArray,
    );
    return Props.applicant
      ? allApplicantFilters(d.item, d.index, subCategories)
      : allServices(d.item, d.index, subCategories);
  };
  return (
    <View style={styles.titleContainer}>
      <FlatList
        data={Props.data}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        initialNumToRender={5}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  titleContainer: {
    // marginHorizontal: 5,
    borderRadius: 8,
    // borderWidth: 1,
    flexDirection: 'row',
    backgroundColor: `#fff`,
    justifyContent: 'space-between',
    // alignItems: 'center',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // elevation: 3,
    // shadowOpacity: 0.2,
    // shadowRadius: 4.65,
    paddingVertical: 10,
    marginVertical: 10,
    // height: 50
  },
  container: {
    paddingHorizontal: 20,
    marginHorizontal: 10,
    // borderRadius: 8,
    // borderWidth: 1,
    flexDirection: 'row',
    backgroundColor: `#fff`,
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    shadowOpacity: 0.2,
    shadowRadius: 4.65,
    paddingVertical: 16,
    marginTop: 10,
    // height: 50
  },
  title: {
    fontFamily: FONTS.ROBOTO_MEDIUM,
    fontSize: 16,
    color: COLORS.BLACK,
    lineHeight: 20,
    // width: '95%',
    // width: '55%',
  },
});
export default MultiSelect;
