"use client";

import {
  LuTable,
  LuZap,
  LuTarget,
  LuAward,
  LuHexagon,
  LuBookType,
  LuLink2,
  LuMapPin,
  LuFilter,
} from "react-icons/lu";
import { useState, useEffect } from "react";
import { MdWaterDrop } from "react-icons/md";
import { LiaComment } from "react-icons/lia";
import { TbSquareChevronDownFilled } from "react-icons/tb";
import { FaCircleDot } from "react-icons/fa6";
import { recipeTypeMap, recipeWorldMap } from "@/constants";
import StarRating from "@/components/StarRating";
import { LuChefHat, LuMap, LuBeef, LuGem } from "react-icons/lu";
import { LuShoppingBag } from "react-icons/lu";
import { RecipeItems, Recipes, LocationRecipes } from "@/lib/db";
import RoundedItem from "@/components/RoundedItem";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Information from "@/components/Information";
import Filter from "@/components/Filter";
import ResponsiveImage from "@/components/ResponsiveImage";
import Tag from "@/components/Tag";

interface RunePropertyListProps {
  recipes: Recipes[];
  recipeItems: RecipeItems[];
  locationRecipes: LocationRecipes[];
}
type Filter = {
  id?: number;
  category?: string;
  name?: string;
};

export const RecipePropertyList: React.FC<RunePropertyListProps> = ({
  recipes,
  recipeItems,
  locationRecipes,
}) => {
  const [list, setList] = useState<Recipes[]>(recipes);
  const [filter, setFilter] = useState<Filter>({});
  const searchParams = useSearchParams();
  const id = searchParams.get("id"); // '1' が取れる
  useEffect(() => {
    if (filter.id) {
      const result = recipes.filter((item) => item.id === filter.id);
      setList(result);
    } else {
      setList(recipes);
    }
  }, [filter]);

  useEffect(() => {
    if (id) {
      setFilter({ id: Number(id) });
    }
  }, [id]);
  return (
    <>
      <Filter list={recipes as []} filter={filter} setFilter={setFilter} />

      {list.map((recipe, index) => {
        // 必要アイテムを抽出
        const useItems = recipeItems
          .filter((item) => item.recipeId === recipe.id)
          .map((item, index) => (
            <li key={index}>
              <a
                href={`/systems/item/${item.itemId}`}
                className="px-2 py-1 bg-white hover:bg-blue-100 border border-gray-300 rounded-md text-sm text-gray-700 transition-colors font-bold"
              >
                {item.ItemName}
              </a>
            </li>
          ));

        // 獲得場所を抽出
        const location = locationRecipes.find(
          (item) => item.recipeId == recipe.id,
        );

        const properties = [
          {
            label: <>種別</>,
            value: recipeTypeMap[recipe.type],
          },
          {
            label: <>世界</>,
            value: recipe.world ? recipeWorldMap[recipe.world] : "-",
          },
        ];
        const description = recipe.description ? (
          <div>{recipe.description}</div>
        ) : null;

        const hoge =
          location === undefined ? (
            "-"
          ) : (
            <>
              <strong className="flex items-center">
                <LuMapPin className="text-red-600 mr-1" />
                {location.locationName}
              </strong>
              <p className="font-normal">{location.remarks}</p>
              <ResponsiveImage
                src={`/systems/recipe-location${recipe.id}.jpg`}
                noSpace={true}
              />
            </>
          );
        return (
          <div
            key={index}
            className="mb-4 border border-slate-200 rounded-lg p-3 shadow-xs"
          >
            <div className="flex">
              {recipe.image && (
                <>
                  <div className="mr-3">
                    <Image
                      src={`/icons/${recipe.image}`}
                      width={55}
                      height={55}
                      alt=""
                      className="rounded-md"
                    />
                  </div>
                </>
              )}
              <div>
                <div className="flex mb-1 items-center">
                  {/* <Image
                src="/icons/recipe-1.jpg"
                width={30}
                height={30}
                alt=""
                className="rounded-sm mr-2"
              /> */}
                  <h3 className="text-[1rem] !mb-0">{recipe.name}</h3>
                </div>
                <div className="mb-2">
                  {recipe.type === "master" ? (
                    <Tag>{recipeTypeMap[recipe.type]}</Tag>
                  ) : null}
                  {recipe.world ? (
                    <Tag>{recipeWorldMap[recipe.world]}</Tag>
                  ) : null}
                </div>
              </div>
            </div>
            <RoundedItem title="ワンダーシェフ" className="mb-2">
              {hoge}
            </RoundedItem>
            <RoundedItem title="料理の効果" className="mb-2">
              {recipe.effect}
              {description}
            </RoundedItem>
            <RoundedItem title="食材" className="mb-2">
              <ul className="pt-1 flex flex-wrap gap-2">{useItems}</ul>
            </RoundedItem>
          </div>
        );
      })}
    </>
  );
};

export default RecipePropertyList;
